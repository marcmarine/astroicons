import type { IconOptionValues } from "../stores/icon-options";
import { toPascalCase } from "./utils";

export function getReactSnippet(
	name: string,
	{ size, strokeWidth, color, rounded, nonScalingStroke }: IconOptionValues,
): string {
	const component = toPascalCase(name);
	const props = [`size={${size}}`, `strokeWidth={${strokeWidth}}`];

	if (color) props.push(`color="${color}"`);
	if (rounded) props.push('strokeLinecap="round"', 'strokeLinejoin="round"');

	if (nonScalingStroke) props.push("nonScalingStroke");

	return `import { ${component} } from "@astroicons/react";

<${component} ${props.join(" ")} />`;
}
