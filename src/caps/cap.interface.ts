import type { CapShape } from "../holiday/holiday.interface.ts";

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