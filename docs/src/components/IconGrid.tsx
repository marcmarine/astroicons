import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useFilteredIcons } from "../hooks/useFilteredIcons";
import { useSelectedIcon } from "../hooks/useSelectedIcon";
import type { IconData } from "../lib/icons";
import { scrollToCategory, slugify } from "../lib/utils";
import { usePanel } from "../stores/panel";
import IconCard from "./IconCard";
import SymbolDetail from "./SymbolDetail";

export default function IconGrid() {
	const { preview, expanded } = useSelectedIcon();
	// Stays mounted but hidden under the expanded detail, ready to reduce into
	const selected = preview ?? expanded;

	const selectedCategory = usePanel((s) => s.selectedCategory);
	const { filteredIcons } = useFilteredIcons();

	useEffect(() => {
		if (selectedCategory) scrollToCategory(selectedCategory);
	}, [selectedCategory]);

	const grouped = selectedCategory
		? filteredIcons.reduce<Record<string, IconData[]>>((acc, icon) => {
				acc[icon.category] = [...(acc[icon.category] ?? []), icon];
				return acc;
			}, {})
		: null;

	return (
		<div className="flex flex-col w-full h-auto">
			<div className="relative p-2 pb-6 flex-1">
				{grouped ? (
					Object.entries(grouped).map(([cat, items]) => (
						<section key={cat}>
							<h3
								id={slugify(cat)}
								className="mt-6 first:mt-2 mb-3 px-1 scroll-mt-24 text-sm font-medium"
							>
								{cat}
							</h3>
							<IconList icons={items} selected={preview} />
						</section>
					))
				) : (
					<IconList icons={filteredIcons} selected={preview} />
				)}
				<div className="fixed inset-x-0 bottom-0 backdrop-blur-xl h-[20vh] transform rotate-180 mask-[linear-gradient(#000,transparent_85%,transparent)] pointer-events-none"></div>
			</div>
			<AnimatePresence>
				{selected && (
					<motion.div
						initial={{ y: "100%", opacity: 1, filter: "blur(10px)" }}
						animate={{
							y: 0,
							opacity: 1,
							filter: "blur(0)",
							backdropFilter: "blur(40px)",
						}}
						exit={{ y: "102%", opacity: 0, filter: "blur(10px)" }}
						transition={{ type: "spring", stiffness: 300, damping: 30 }}
						className={`mx-1 mb-2.5 mt-12 sticky bottom-2 z-20 rounded-lg border border-(--border-color) ${expanded ? "invisible" : "vt-detail"}`}
					>
						<SymbolDetail symbol={selected} />
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

interface IconListProps {
	icons: IconData[];
	selected?: string;
}

function IconList({ icons, selected }: IconListProps) {
	return (
		<div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2">
			{icons.map((icon) => (
				<IconCard
					key={icon.name}
					name={icon.name}
					isSelected={icon.name === selected}
				/>
			))}
		</div>
	);
}
