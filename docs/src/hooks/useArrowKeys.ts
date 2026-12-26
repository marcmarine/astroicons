import { useEffect, useEffectEvent } from "react";

interface ArrowKeys {
	onLeft: () => void;
	onRight: () => void;
}

export function useArrowKeys({ onLeft, onRight }: ArrowKeys) {
	const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
		// Alt/Cmd + arrow navigate through the browser history
		if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) {
			return;
		}
		// The code block has a select that uses the arrow keys
		if (
			event.target instanceof Element &&
			event.target.closest("va-code-block, input, select, textarea")
		) {
			return;
		}

		if (event.key === "ArrowLeft") onLeft();
		if (event.key === "ArrowRight") onRight();
	});

	useEffect(() => {
		const listener = (event: KeyboardEvent) => handleKeyDown(event);
		window.addEventListener("keydown", listener);
		return () => window.removeEventListener("keydown", listener);
	}, []);
}
