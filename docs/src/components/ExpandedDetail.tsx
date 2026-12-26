import { Icon } from "@astroicons/react/icon";
import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useArrowKeys } from "../hooks/useArrowKeys";
import { useIconDetail } from "../hooks/useIconDetail";
import { useModalDialog } from "../hooks/useModalDialog";
import { useSelectedIcon } from "../hooks/useSelectedIcon";
import type { IconData } from "../lib/icons";
import { detailPath, previewPath } from "../lib/routes";
import { useIconProps } from "../stores/icon-options";
import { searchInputRef } from "../stores/panel";
import ActionButton from "./ActionButton";
import Customize from "./Customize";
import IconCode from "./IconCode";
import IconPager from "./IconPager";
import Logo from "./Logo";
import PanelButton from "./PanelButton";

const ICON_SIZE = 24;
const GRID_MARGIN = 2;
const GRID_SIZE = ICON_SIZE + GRID_MARGIN * 2;
const GRID_LINES = Array.from(
	{ length: GRID_SIZE + 1 },
	(_, i) => `M${i} 0V${GRID_SIZE}M0 ${i}H${GRID_SIZE}`,
).join("");

export default function ExpandedDetail() {
	const { expanded } = useSelectedIcon();

	return expanded ? <DetailDialog symbol={expanded} /> : null;
}

function DetailDialog({ symbol }: { symbol: string }) {
	const [, navigate] = useLocation();
	const { size: _size, ...iconProps } = useIconProps();
	const detail = useIconDetail(symbol);

	const reduce = () => navigate(previewPath(symbol), { transition: true });
	const close = () => navigate("/", { transition: true });
	const page = (icon?: IconData | null) =>
		icon && navigate(detailPath(icon.name), { transition: true });

	const dialogProps = useModalDialog(reduce);
	useArrowKeys({
		onLeft: () => page(detail?.prev),
		onRight: () => page(detail?.next),
	});

	// When landing here directly, leave the grid in view behind the dialog
	useEffect(() => {
		if (window.scrollY === 0) {
			searchInputRef.current?.scrollIntoView({ behavior: "instant" });
		}
	}, []);

	const title = detail?.icon.display;
	useEffect(() => {
		const siteTitle = document.title;
		if (title) document.title = `${title} · ${siteTitle}`;
		return () => {
			document.title = siteTitle;
		};
	}, [title]);

	if (!detail) return null;
	const { icon, prev, next, svg, actions } = detail;

	return (
		<dialog
			{...dialogProps}
			aria-labelledby="icon-detail-title"
			className="vt-detail fixed inset-2 m-0 size-auto max-w-none max-h-none p-4 open:flex flex-col gap-4 overflow-y-auto rounded-lg border border-(--border-color) bg-transparent text-(--color-base) backdrop-blur-[40px] backdrop:bg-transparent backdrop:backdrop-blur-2xl outline-none"
		>
			<div className="flex items-start justify-between gap-4">
				<div className="min-w-0">
					<h2
						id="icon-detail-title"
						className="vt-title w-fit mb-1 text-4xl sm:text-5xl font-bold"
					>
						{icon.display}
					</h2>
					<p className="flex gap-2 text-sm">
						<span className="font-mono">{icon.name}</span>
						<span className="opacity-60">·</span>
						<span className="opacity-60">{icon.category}</span>
					</p>
				</div>
				<div className="flex gap-2">
					<PanelButton onClick={reduce}>Reduce</PanelButton>
					<PanelButton onClick={close}>Close</PanelButton>
				</div>
			</div>
			<div className="flex-1 min-h-0 flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(20rem,28rem)] not-lg:min-h-fit">
				<div className="lg:@container-size flex items-center justify-center min-h-0">
					<div className="w-full max-w-lg lg:w-[min(100cqw,100cqh-1.75rem)] lg:max-w-none">
						<div className="vt-icon p-4 aspect-square border border-(--border-color) rounded-md">
							<div className="relative size-full flex items-center justify-center">
								<svg
									aria-hidden="true"
									viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
									className="absolute inset-0 size-full overflow-visible opacity-10"
								>
									<path
										d={GRID_LINES}
										stroke="currentColor"
										vectorEffect="non-scaling-stroke"
									/>
								</svg>
								<Icon
									name={icon.name}
									{...iconProps}
									size={`${(ICON_SIZE / GRID_SIZE) * 100}%`}
									className="relative"
								/>
							</div>
						</div>
						<p className="mt-3 flex items-center gap-1.5 text-xs">
							<span className="opacity-60">Powered by</span>
							<Link
								href="/"
								transition
								className="flex items-center gap-1 font-bold hover:underline"
							>
								<Logo size={14} />
								Astroicons
							</Link>
						</p>
					</div>
				</div>
				<div className="flex flex-col gap-4 min-h-0 lg:mb-7">
					<Customize className="border rounded-md" />
					<div className="vt-code h-64 lg:h-auto lg:flex-1 min-h-0">
						<IconCode name={icon.name} svg={svg} fill />
					</div>
				</div>
			</div>
			<div className="flex items-end justify-between">
				<IconPager prev={prev} next={next} onSelect={page} />
				<ActionButton options={actions} defaultOptionId="copy-svg" />
			</div>
		</dialog>
	);
}
