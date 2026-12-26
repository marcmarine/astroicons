import { flushSync } from "react-dom";
import type { AroundNavHandler } from "wouter";

export const previewPath = (name: string) => `/?icon=${name}`;
export const detailPath = (name: string) => `/${name}`;

const isDetailPath = (path: string) => path !== "/" && !path.startsWith("/?");

let currentTransition: ViewTransition | null = null;

/** Runs navigations marked with `transition: true` inside a view transition. */
export const aroundNav: AroundNavHandler = (navigate, to, options) => {
	const reducedMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;

	if (!options?.transition || !document.startViewTransition || reducedMotion) {
		navigate(to, options);
		return;
	}

	// Between expanded icons only the icon itself is animated
	const isPaging = isDetailPath(window.location.pathname) && isDetailPath(to);
	const root = document.documentElement;
	root.classList.toggle("vt-paging", isPaging);

	const transition = document.startViewTransition(() => {
		flushSync(() => navigate(to, options));
	});
	currentTransition = transition;
	transition.finished.finally(() => {
		if (currentTransition === transition) root.classList.remove("vt-paging");
	});
};
