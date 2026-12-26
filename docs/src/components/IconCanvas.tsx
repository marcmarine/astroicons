import { Icon, type IconName } from "@astroicons/react/icon";
import { useIconOptions, useMagnifiedIconProps } from "../stores/icon-options";

const MIN_SIZE = 8;
const MAX_CELLS = 64;

/** Each cell is one pixel of the icon, or more when they'd be too dense. */
function getGrid(iconSize: number) {
	const size = Math.max(Math.round(iconSize) || 0, MIN_SIZE);
	let pixelsPerCell = 1;
	while (size / pixelsPerCell > MAX_CELLS) pixelsPerCell *= 2;

	const iconCells = size / pixelsPerCell;
	const margin = Math.ceil(iconCells / 12);
	const cells = Math.ceil(iconCells) + margin * 2;
	const lines = Array.from(
		{ length: cells + 1 },
		(_, i) => `M${i} 0V${cells}M0 ${i}H${cells}`,
	).join("");

	return { cells, lines, iconScale: iconCells / cells };
}

export default function IconCanvas({ name }: { name: IconName }) {
	const size = useIconOptions((s) => s.size);
	const iconProps = useMagnifiedIconProps();
	const { cells, lines, iconScale } = getGrid(size);

	return (
		<div className="relative size-full flex items-center justify-center">
			<svg
				aria-hidden="true"
				viewBox={`0 0 ${cells} ${cells}`}
				className="absolute inset-0 size-full overflow-visible opacity-10"
			>
				<path
					d={lines}
					stroke="currentColor"
					vectorEffect="non-scaling-stroke"
				/>
			</svg>
			<Icon
				name={name}
				{...iconProps}
				size={`${iconScale * 100}%`}
				className="relative"
			/>
		</div>
	);
}
