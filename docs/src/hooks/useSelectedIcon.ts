import { useRoute, useSearch } from "wouter";
import { icons } from "../lib/icons";

const findName = (name?: string | null) =>
	icons.find((icon) => icon.name === name)?.name;

/** `/?icon=name` opens the preview panel and `/name` the expanded detail. */
export function useSelectedIcon() {
	const [, params] = useRoute("/:symbol");
	const search = useSearch();

	return {
		preview: findName(new URLSearchParams(search).get("icon")),
		expanded: findName(params?.symbol),
	};
}
