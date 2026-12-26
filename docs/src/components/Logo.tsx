import { Moon, Sun } from "@astroicons/react";

interface LogoProps {
	size?: number;
}

export default function Logo({ size = 20 }: LogoProps) {
	return (
		<span className="flex items-center" aria-hidden="true">
			<Sun strokeWidth={1.8} size={size} stroke="cyan" />
			<Moon
				strokeWidth={1.8}
				size={size}
				stroke="gold"
				style={{ marginLeft: size * -0.4 }}
			/>
		</span>
	);
}
