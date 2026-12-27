import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { type INode, parse } from "svgson";

const ICONS_DIR = fileURLToPath(new URL("../../../icons/", import.meta.url));
const SRC_DIR = fileURLToPath(new URL("../src/", import.meta.url));
const OUT_DIR = path.join(SRC_DIR, "icons");
const REGISTRY_PATH = path.join(SRC_DIR, "iconRegistry.ts");
const MANIFEST_PATH = path.join(SRC_DIR, "icons.manifest.json");

type IconNodeElement = [
	name: string,
	attributes: Record<string, string>,
	children?: IconNodeElement[],
];

const toPascalCase = (str: string) =>
	str
		.split("-")
		.map((s) => s[0].toUpperCase() + s.slice(1))
		.join("");

const toReactAttribute = (attr: string) =>
	/^(data|aria)-/.test(attr)
		? attr
		: attr.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());

const toReactAttributes = (attributes: Record<string, string>) =>
	Object.fromEntries(
		Object.entries(attributes).map(([attr, value]) => [
			toReactAttribute(attr),
			value,
		]),
	);

const toIconNode = ({ name, attributes, children }: INode): IconNodeElement =>
	children.length > 0
		? [name, toReactAttributes(attributes), children.map(toIconNode)]
		: [name, toReactAttributes(attributes)];

const hashSvg = (svg: string) =>
	`sha256:${createHash("sha256").update(svg).digest("hex")}`;

// `Icon` ignores hyphens when resolving names, so they must stay unique without them
const assertUniqueAliases = (iconNames: string[]) => {
	const seen = new Map<string, string>();

	for (const iconName of iconNames) {
		const alias = iconName.replaceAll("-", "");
		const existing = seen.get(alias);
		if (existing) {
			throw new Error(
				`Icons "${existing}" and "${iconName}" only differ in their hyphens`,
			);
		}
		seen.set(alias, iconName);
	}
};

async function main() {
	await mkdir(OUT_DIR, { recursive: true });
	const files = (await readdir(ICONS_DIR))
		.filter((f) => f.endsWith(".svg"))
		.sort((a, b) => a.localeCompare(b));
	assertUniqueAliases(files.map((f) => f.replace(/\.svg$/, "")));
	const exports = [];
	const registryImports = [];
	const registryEntries = [];
	const manifestEntries: Record<string, string> = {};

	for (const file of files) {
		const iconName = file.replace(/\.svg$/, "");
		const componentName = toPascalCase(iconName);
		const svg = await readFile(path.join(ICONS_DIR, file), "utf-8");
		const ast = await parse(svg);
		const iconNode = ast.children.map(toIconNode);
		manifestEntries[iconName] = hashSvg(svg);

		const content = `import createIcon from '../createIcon';

const ${componentName} = createIcon('${iconName}', ${JSON.stringify(iconNode)});

export default ${componentName};
`;

		await writeFile(path.join(OUT_DIR, `${iconName}.tsx`), content);
		exports.push(
			`export { default as ${componentName} } from './${iconName}';`,
		);
		registryImports.push(`import ${componentName} from "./icons/${iconName}";`);
		registryEntries.push(`\t"${iconName}": ${componentName},`);
	}

	await writeFile(path.join(OUT_DIR, "index.ts"), exports.join("\n") + "\n");

	const registryContent = `${registryImports.join("\n")}
import type { Icon } from "./types";

export const icons = {
${registryEntries.join("\n")}
} satisfies Record<string, Icon>;

export type IconName = keyof typeof icons;
`;

	await writeFile(REGISTRY_PATH, registryContent);

	const manifestContent = `${JSON.stringify({ icons: manifestEntries }, null, "\t")}\n`;
	await writeFile(MANIFEST_PATH, manifestContent);

	console.log(
		`Generated ${files.length} icons in ${OUT_DIR} and wrote ${path.basename(MANIFEST_PATH)}`,
	);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
