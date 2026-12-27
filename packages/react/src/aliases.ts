import { type IconName, icons } from "./iconRegistry";
import type { Icon } from "./types";

type StripHyphens<S extends string> = S extends `${infer A}-${infer B}`
	? `${A}${StripHyphens<B>}`
	: S;

type HyphenatedAspect = Extract<
	IconName,
	| "bi-quintile"
	| "bi-septile"
	| "semi-sextile"
	| "semi-square"
	| "sesqui-square"
	| "tri-septile"
>;

export type IconAlias = StripHyphens<HyphenatedAspect>;

const stripHyphens = (name: string) => name.replaceAll("-", "");

const iconsByAlias = new Map<string, Icon>(
	Object.entries(icons).map(([name, icon]) => [stripHyphens(name), icon]),
);

export const findByAlias = (name: string) =>
	iconsByAlias.get(stripHyphens(name));
