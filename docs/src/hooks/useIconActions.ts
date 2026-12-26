import { useEffect, useRef, useState } from "react";
import { copyPngToClipboard, downloadIcon } from "../lib/actions";
import { toSvgDataUrl } from "../lib/svg";

const FEEDBACK_DURATION = 1500;

export function useIconActions(name: string, svg: string) {
	const [activeId, setActiveId] = useState<string | null>(null);
	const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

	useEffect(() => () => clearTimeout(timeoutRef.current), []);

	const actions = [
		{
			id: "copy-svg",
			label: "Copy SVG",
			feedback: "Copied!",
			run: () => navigator.clipboard.writeText(svg),
		},
		{
			id: "copy-data-url",
			label: "Copy Data URL",
			feedback: "Copied!",
			run: () => navigator.clipboard.writeText(toSvgDataUrl(svg)),
		},
		{
			id: "copy-png",
			label: "Copy PNG",
			feedback: "Copied!",
			run: () => copyPngToClipboard(svg),
		},
		{
			id: "download-svg",
			label: "Download SVG",
			feedback: "Downloading...",
			run: () => downloadIcon(svg, name, "svg"),
		},
		{
			id: "download-png",
			label: "Download PNG",
			feedback: "Downloading...",
			run: () => downloadIcon(svg, name, "png"),
		},
	];

	return actions.map(({ id, label, feedback, run }) => ({
		id,
		label: activeId === id ? feedback : label,
		onSelect: () => {
			run();
			setActiveId(id);
			clearTimeout(timeoutRef.current);
			timeoutRef.current = setTimeout(
				() => setActiveId(null),
				FEEDBACK_DURATION,
			);
		},
	}));
}
