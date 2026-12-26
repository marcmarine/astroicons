import type { ComponentProps } from "react";

export default function PanelButton({
	className = "rounded",
	...props
}: ComponentProps<"button">) {
	return (
		<button
			type="button"
			className={`p-2 text-sm bg-black/4 dark:bg-white/4 hover:bg-black/8 dark:hover:bg-white/8 disabled:opacity-40 disabled:pointer-events-none ${className}`}
			{...props}
		/>
	);
}
