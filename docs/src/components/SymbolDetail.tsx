import { Icon } from "@astroicons/react/icon";
import { useLocation } from "wouter";
import { useIconDetail } from "../hooks/useIconDetail";
import { detailPath, previewPath } from "../lib/routes";
import { useIconProps } from "../stores/icon-options";
import ActionButton from "./ActionButton";
import IconCode from "./IconCode";
import IconPager from "./IconPager";
import PanelButton from "./PanelButton";

interface SymbolDetailProps {
	symbol: string;
}

export default function SymbolDetail({ symbol }: SymbolDetailProps) {
	const [, navigate] = useLocation();
	const { size: _size, ...iconProps } = useIconProps();
	const detail = useIconDetail(symbol);

	if (!detail) return null;
	const { icon, prev, next, svg, actions } = detail;

	const close = () => navigate("/");
	const expand = () => navigate(detailPath(icon.name), { transition: true });

	return (
		<div className="p-4 flex flex-wrap gap-4 max-h-[calc(100vh-1rem)] relative">
			<div className="w-full sm:flex-1 flex flex-col gap-3 sm:max-w-xs">
				<div className="vt-icon p-2 border border-(--border-color) rounded-md flex items-center justify-center aspect-square">
					<Icon name={icon.name} {...iconProps} size="100%" />
				</div>
			</div>
			<div className="flex-1 flex flex-wrap relative">
				<div className="flex-1 min-w-0">
					<h2 className="vt-title w-fit mb-1 text-4xl font-bold">
						{icon.display}
					</h2>
					<h4 className="mb-1 font-mono">{icon.name}</h4>
					<p className="mb-2 text-sm opacity-60">{icon.category}</p>
				</div>
				<div className="flex items-start gap-2">
					<PanelButton onClick={expand}>Expand</PanelButton>
					<PanelButton onClick={close}>Close</PanelButton>
				</div>
				<div className="vt-code flex-0 basis-full">
					<IconCode name={icon.name} svg={svg} />
				</div>
				<div className="-mx-1 -mb-1 sm:mb-0 flex-1 basis-full flex items-end justify-between mt-4">
					<IconPager
						prev={prev}
						next={next}
						onSelect={(icon) => navigate(previewPath(icon.name))}
					/>
					<ActionButton options={actions} defaultOptionId="copy-svg" />
				</div>
			</div>
		</div>
	);
}
