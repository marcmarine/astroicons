import { getReactSnippet } from "../lib/react-snippet";
import { formatSvg } from "../lib/utils";
import { useIconOptionValues } from "../stores/icon-options";
import { usePanel } from "../stores/panel";

import "va-code-block";

interface IconCodeProps {
	name: string;
	svg: string;
	fill?: boolean;
}

export default function IconCode({ name, svg, fill }: IconCodeProps) {
	const iconOptions = useIconOptionValues();
	const codeFormat = usePanel((s) => s.codeFormat);
	const setCodeFormat = usePanel((s) => s.setCodeFormat);

	return (
		<va-code-block
			fill={fill}
			selected={codeFormat}
			onChange={(e) =>
				setCodeFormat(e.currentTarget.getAttribute("selected") ?? "SVG")
			}
		>
			<pre data-label="SVG">
				<code className="language-html">{formatSvg(svg)}</code>
			</pre>
			<pre data-label="React">
				<code className="language-tsx">
					{getReactSnippet(name, iconOptions)}
				</code>
			</pre>
		</va-code-block>
	);
}
