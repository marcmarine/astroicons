import { icons } from "../lib/icons";
import { customizeSvg, getIconSvg } from "../lib/svg";
import { useIconOptionValues } from "../stores/icon-options";
import { useIconActions } from "./useIconActions";

export function useIconDetail(name: string) {
	const iconOptions = useIconOptionValues();
	const index = icons.findIndex((icon) => icon.name === name);
	const svg = customizeSvg(getIconSvg(name), iconOptions);
	const actions = useIconActions(name, svg);

	const icon = icons[index];
	if (!icon || !svg) return null;

	return {
		icon,
		prev: icons[index - 1] ?? null,
		next: icons[index + 1] ?? null,
		svg,
		actions,
	};
}
