export type CapShape = "wave" | "fringe" | "icicles" | "drips";
export type CapSize = "small" | "medium" | "large";

export interface CapCard {
	width: number;
	radius: number;
	size: CapSize;
	shape: CapShape;
	overhang: number;
}

export interface Cap {
	path: string;
	start: number;
	width: number;
	shade: number;
}