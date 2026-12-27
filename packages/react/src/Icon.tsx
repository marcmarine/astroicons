import { createElement, forwardRef } from "react";
import { findByAlias, type IconAlias } from "./aliases";
import { type IconName, icons } from "./iconRegistry";
import type { IconProps } from "./types";

const Icon = forwardRef<
	SVGSVGElement,
	IconProps & { name: IconName | IconAlias }
>(
	({ name, ...props }, ref) => {
		const Component = icons[name as IconName] ?? findByAlias(String(name));

		if (!Component) {
			if (process.env.NODE_ENV !== "production") {
				console.warn(
					`[astroicons] Icon "${name}" not found in registry.`,
				);
			}
			return null;
		}

		return createElement(Component, { ...props, ref });
	},
);

Icon.displayName = "Icon";

export default Icon;
