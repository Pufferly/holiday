import type { CapSize } from "../cap.interface.ts";

interface CapNumbers {
	corner: number;
	part: number;
	hillStep: number;
	dropStep: number;
	fringe: number;
	icicleStep: number;
	icicleBase: number;
	icicleLength: number;
	shade: number;
}

export const SIZES: Record<CapSize, CapNumbers> = {
	small: { corner: 12, part: 0.5, hillStep: 100, dropStep: 90, fringe: 0.8, icicleStep: 12, icicleBase: 13, icicleLength: 8, shade: 2 },
	medium: { corner: 14, part: 0.75, hillStep: 160, dropStep: 130, fringe: 1, icicleStep: 20, icicleBase: 17, icicleLength: 13, shade: 2 },
	large: { corner: 18, part: 1, hillStep: 180, dropStep: 170, fringe: 1, icicleStep: 26, icicleBase: 24, icicleLength: 16, shade: 4 }
}