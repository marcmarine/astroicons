import type { IconOptionValues } from "../stores/icon-options";

const VIEW_BOX_SIZE = 24;
const NON_SCALING_ATTRIBUTE = ' vector-effect="non-scaling-stroke"';

const svgModules = import.meta.glob("../../../icons/*.svg", {
	eager: true,
	query: "?raw",
	import: "default",
}) as Record<string, string>;

const svgByName = Object.fromEntries(
	Object.entries(svgModules).map(([path, content]) => {
		const filename = path.split("/").pop() ?? "";
		const name = filename.replace(/\.svg$/, "");
		return [name, content];
	}),
) as Record<string, string>;

export function getIconSvg(name: string): string {
	return svgByName[name] ?? "";
}

export function customizeSvg(svg: string, options: IconOptionValues): string {
	const { size, strokeWidth, color, rounded, nonScalingStroke } = options;

	const customized = svg.replace(/<svg\b[^>]*>/, (tag) => {
		let root = tag
			.replace(/\swidth="[^"]*"/, ` width="${size}"`)
			.replace(/\sheight="[^"]*"/, ` height="${size}"`)
			.replace(/\sstroke="[^"]*"/, ` stroke="${color ?? "currentColor"}"`)
			.replace(/\sstroke-width="[^"]*"/, ` stroke-width="${strokeWidth}"`);

		if (rounded) {
			root = root.replace(
				/>$/,
				' stroke-linecap="round" stroke-linejoin="round">',
			);
		}

		return root;
	});

	return nonScalingStroke
		? customized.replace(/<(?!svg\b)\w+/g, `$&${NON_SCALING_ATTRIBUTE}`)
		: customized;
}

export function toScalingStrokeWidth(strokeWidth: number, size: number) {
	return size > 0 ? (strokeWidth * VIEW_BOX_SIZE) / size : strokeWidth;
}

export function toScalableSvg(svg: string): string {
	if (!svg.includes(NON_SCALING_ATTRIBUTE)) return svg;
	const size = Number(svg.match(/\swidth="([^"]*)"/)?.[1]);

	return svg
		.replaceAll(NON_SCALING_ATTRIBUTE, "")
		.replace(
			/\sstroke-width="([^"]*)"/,
			(_, width) =>
				` stroke-width="${toScalingStrokeWidth(Number(width), size)}"`,
		);
}

export function toSvgDataUrl(svg: string): string {
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
