import type { IconData } from "../lib/icons";
import PanelButton from "./PanelButton";

interface IconPagerProps {
	prev: IconData | null;
	next: IconData | null;
	onSelect: (icon: IconData) => void;
}

export default function IconPager({ prev, next, onSelect }: IconPagerProps) {
	return (
		<div className="flex gap-px">
			<PanelButton
				onClick={() => prev && onSelect(prev)}
				disabled={!prev}
				className="rounded-l"
			>
				Prev
			</PanelButton>
			<PanelButton
				onClick={() => next && onSelect(next)}
				disabled={!next}
				className="rounded-r"
			>
				Next
			</PanelButton>
		</div>
	);
}
