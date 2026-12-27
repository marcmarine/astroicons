export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function scrollToToolbar(toolbar: HTMLElement | null) {
	toolbar?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const slugify = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export function scrollToCategory(category: string) {
	document
		.getElementById(slugify(category))
		?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function formatSvg(svg: string): string {
	const indent = "  ";
	return svg
		.replace(/></g, ">\n<")
		.split("\n")
		.map((line, i) => {
			if (i === 0) return line;
			if (line.startsWith("</svg>")) return line;
			return indent + line;
		})
		.join("\n");
}

export const toPascalCase = (s: string) =>
	s.split("-").map(capitalize).join("");

export const stripSeparators = (s: string) => s.replace(/[-\s]+/g, "");

export function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
