import {
	createElement,
	forwardRef,
	type ReactElement,
	type SVGAttributes,
} from "react";
import defaultAttributes from "./defaultAttributes";
import type { Icon, IconNode, IconNodeElement, IconProps } from "./types";

const nonScalingAttributes = {
	vectorEffect: "non-scaling-stroke",
} satisfies SVGAttributes<SVGElement>;

const toElement = (
	[tag, attrs, children]: IconNodeElement,
	key: number,
	sharedAttributes?: SVGAttributes<SVGElement>,
): ReactElement =>
	createElement(
		tag,
		{ key, ...sharedAttributes, ...attrs },
		children?.map((child, index) => toElement(child, index, sharedAttributes)),
	);

const createIcon = (iconName: string, iconNode: IconNode): Icon => {
	const Component = forwardRef<SVGSVGElement, IconProps>(
		(
			{
				size = 24,
				strokeWidth = 1,
				color = "currentColor",
				nonScalingStroke = false,
				className,
				...rest
			},
			ref,
		) =>
			createElement(
				"svg",
				{
					ref,
					...defaultAttributes,
					width: size,
					height: size,
					stroke: color,
					strokeWidth,
					className,
					...rest,
				},
				iconNode.map((node, index) =>
					toElement(
						node,
						index,
						nonScalingStroke ? nonScalingAttributes : undefined,
					),
				),
			),
	);

	Component.displayName = iconName;
	return Component;
};

export default createIcon;
