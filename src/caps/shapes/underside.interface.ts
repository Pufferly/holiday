import type { CapSize } from "../cap.interface.ts";

export interface Underside {
	lowOf: (size: CapSize) => number;
	pathOf: (start: number, length: number, size: CapSize) => string;
	isRolled: boolean;
}