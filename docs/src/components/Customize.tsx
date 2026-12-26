import { useId, useRef } from "react";
import { useIconOptions, useIsCustomized } from "../stores/icon-options";
import { usePanel } from "../stores/panel";

interface CustomizePanelProps {
	className?: string;
}

export default function Customize({ className }: CustomizePanelProps) {
	const { size, strokeWidth, color, rounded, nonScalingStroke, set, reset } =
		useIconOptions();
	const isCustomized = useIsCustomized();
	const toggleRef = useRef<HTMLButtonElement>(null);
	const isOpen = usePanel((s) => s.showCustomize);
	const toggle = usePanel((s) => s.toggleCustomize);

	const sizeId = useId();
	const strokId = useId();
	const strokeWidthId = useId();
	const endPointId = useId();
	const contentId = useId();
	return (
		<div
			className={["@container shrink-0 border-(--border-color)", className]
				.filter(Boolean)
				.join(" ")}
		>
			<div className="relative">
				<h3 className="font-semibold text-sm">
					<button
						ref={toggleRef}
						type="button"
						onClick={toggle}
						aria-expanded={isOpen}
						aria-controls={contentId}
						className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer rounded-md outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--color-primary)"
					>
						Customize
						<span
							aria-hidden="true"
							className={`w-3 border-t border-current ${isOpen ? "h-px" : "h-[7px] border-b"}`}
						/>
					</button>
				</h3>
				{isCustomized && (
					<button
						type="button"
						onClick={() => {
							reset();
							// This button disappears, so keep the focus in the panel
							toggleRef.current?.focus();
						}}
						className="absolute inset-y-0 right-9 my-auto h-fit px-2 py-1 text-xs rounded opacity-60 hover:opacity-100 hover:bg-(--color-base)/5 focus-visible:opacity-100 cursor-pointer"
					>
						Reset
					</button>
				)}
			</div>
			<div
				id={contentId}
				inert={!isOpen}
				className={`grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
			>
				<div className="min-h-0 overflow-hidden">
					<div className="px-4 pt-2 pb-3 grid gap-x-6 gap-y-5 @2xs:grid-cols-2">
						<div>
							<label htmlFor={sizeId} className="mb-2 text-xs block">
								Size
							</label>
							<div className="-mx-1 flex items-center gap-2">
								<div className="flex items-center flex-1 gap-2 px-3 py-1.5 rounded-lg border border-(--border-color) hover:bg-(--color-base)/2 transition-all focus-within:border-(--color-base)/20">
									<span className="text-xs opacity-80">W</span>
									<input
										id={sizeId}
										type="number"
										min={8}
										max={256}
										value={size}
										onChange={(e) => set({ size: Number(e.target.value) })}
										className="w-full bg-transparent text-xs outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
									/>
								</div>
								<div className="flex items-center flex-1 gap-2 px-3 py-1.5 rounded-lg border border-(--border-color) hover:bg-(--color-base)/2 transition-all focus-within:border-(--color-base)/20">
									<span className="text-xs opacity-80">H</span>
									<input
										aria-label="Height"
										type="number"
										min={8}
										max={256}
										value={size}
										onChange={(e) => set({ size: Number(e.target.value) })}
										className="w-full bg-transparent text-xs outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
									/>
								</div>
							</div>
						</div>

						<fieldset className="@2xs:row-span-2">
							<label htmlFor={strokId} className="mb-2 text-xs block">
								Stroke
							</label>
							<div className="-mx-1 flex items-center gap-2 px-2 py-1.5 rounded-lg border border-(--border-color) mb-2 hover:bg-(--color-base)/2 transition-all focus-within:border-(--color-base)/20">
								<div className="relative size-4 cursor-pointer shrink-0">
									<input
										id={strokId}
										type="color"
										value={color ?? "#ffffff"}
										onChange={(e) => set({ color: e.target.value })}
										className="absolute inset-0 size-full cursor-pointer opacity-0"
									/>
									<div
										className="size-full rounded-xs border border-(--border-color)"
										style={{ backgroundColor: color ?? "currentColor" }}
									/>
								</div>
								<input
									type="text"
									value={color ?? ""}
									placeholder="currentColor"
									onChange={(e) =>
										set({ color: e.target.value.trim() || null })
									}
									className="w-full bg-transparent text-xs outline-none uppercase placeholder:normal-case"
								/>
							</div>

							<div className="-mx-1 flex items-center gap-2">
								<div className="flex items-center flex-1 gap-2 px-2 py-1.5 rounded-lg border border-(--border-color) hover:bg-(--color-base)/2 transition-all focus-within:border-(--color-base)/20">
									<svg
										className="size-4 shrink-0"
										viewBox="0 0 16 16"
										fill="none"
										stroke="currentColor"
										strokeWidth="1"
									>
										<title>Stroke Width</title>
										<line x1="3" y1="8" x2="13" y2="8" />
										<line x1="3" y1="4" x2="13" y2="4" />
										<line x1="3" y1="12" x2="13" y2="12" />
									</svg>
									<input
										id={strokeWidthId}
										type="number"
										min={0.5}
										max={3}
										step={0.5}
										value={strokeWidth}
										onChange={(e) =>
											set({ strokeWidth: Number(e.target.value) })
										}
										className="w-full bg-transparent text-xs outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
									/>
								</div>
							</div>

							<label
								title="Keep the stroke width in pixels at any size"
								className="relative -mx-1 mt-2 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg border border-(--border-color) text-xs cursor-pointer hover:bg-(--color-base)/2 transition-all has-focus-visible:border-(--color-base)/40"
							>
								<span className="truncate">Non-scaling</span>
								<input
									type="checkbox"
									aria-label="Non-scaling stroke"
									checked={nonScalingStroke}
									onChange={(e) => set({ nonScalingStroke: e.target.checked })}
									className="peer sr-only"
								/>
								<span
									aria-hidden="true"
									className="w-3 h-1.75 shrink-0 rounded-xs border border-current peer-checked:bg-current"
								/>
							</label>
						</fieldset>

						<div>
							<label htmlFor={endPointId} className="mb-2 text-xs block">
								End point
							</label>
							<div className="-mx-1 relative">
								<select
									id={endPointId}
									value={rounded ? "rounded" : "none"}
									onChange={(e) =>
										set({ rounded: e.target.value === "rounded" })
									}
									className="w-full appearance-none px-3 py-1.5 pr-8 rounded-lg border border-(--border-color) bg-transparent text-xs outline-none cursor-pointer"
								>
									<option value="none">None</option>
									<option value="rounded">Rounded</option>
								</select>
								<div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
									<svg
										className="size-3.5"
										viewBox="0 0 16 16"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.5"
									>
										<title>Check</title>
										<path d="M4 6l4 4 4-4" />
									</svg>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
