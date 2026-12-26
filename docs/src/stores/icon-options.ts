import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

export interface IconOptionValues {
	size: number;
	strokeWidth: number;
	/** `null` keeps `currentColor`, so icons follow the theme. */
	color: string | null;
	rounded: boolean;
}

interface IconOptions extends IconOptionValues {
	set: (updates: Partial<IconOptionValues>) => void;
	reset: () => void;
}

const DEFAULT_OPTIONS: IconOptionValues = {
	size: 32,
	strokeWidth: 1.5,
	color: null,
	rounded: false,
};

export const useIconOptions = create<IconOptions>((set) => ({
	...DEFAULT_OPTIONS,
	set: (updates) => set(updates),
	reset: () => set(DEFAULT_OPTIONS),
}));

export function useIsCustomized() {
	return useIconOptions((options) =>
		(Object.keys(DEFAULT_OPTIONS) as (keyof IconOptionValues)[]).some(
			(key) => options[key] !== DEFAULT_OPTIONS[key],
		),
	);
}

export function useIconOptionValues(): IconOptionValues {
	return useIconOptions(
		useShallow(({ size, strokeWidth, color, rounded }) => ({
			size,
			strokeWidth,
			color,
			rounded,
		})),
	);
}

export function useIconProps() {
	const { size, strokeWidth, color, rounded } = useIconOptionValues();

	return {
		size,
		strokeWidth,
		color: color ?? undefined,
		strokeLinecap: rounded ? "round" : undefined,
		strokeLinejoin: rounded ? "round" : undefined,
	} as const;
}
