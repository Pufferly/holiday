import type { CapSize } from "../cap.interface.ts";
import { SIZES } from "./sizes.constant.ts";
import { short } from "./waves.util.ts";

const MIN_BEND = 8;
const MAX_BEND = 20;
const OVERHANG = 3;
const ARM = 6;
const DROOP = 0.75;

const bendOf = (radius: number): number => Math.min(Math.max(radius, MIN_BEND), MAX_BEND);

export const hugInset = (radius: number): number => {
	const depth = Math.max(0, radius - MAX_BEND);
	return short(radius - Math.sqrt(radius ** 2 - depth ** 2) - OVERHANG);
}

export interface CapEnds {
	corner: number;
	start: string;
	right: string;
	left: string;
}

export const hugEnds = (width: number, radius: number, top: number, low: number): CapEnds => {
	const bend = bendOf(radius);
	const corner = bend + 2 * OVERHANG;
	const end = short(low + bend * DROOP);
	const tip = short(end + ARM * 0.65);
	const shoulder = short(top + (end - top) * 0.4);
	const elbow = short(low + (end - low) * 0.4);
	const reach = short(ARM + (corner - ARM) * 0.4);
	return {
		corner,
		start: `M0 ${end}C0 ${shoulder} ${short(corner * 0.4)} ${top} ${corner} ${top}`,
		right: `C${short(width - corner * 0.4)} ${top} ${width} ${shoulder} ${width} ${end}C${width} ${tip} ${width - ARM} ${tip} ${width - ARM} ${end}`
			+ `C${width - ARM} ${elbow} ${short(width - reach)} ${low} ${width - corner} ${low}`,
		left: `C${reach} ${low} ${ARM} ${elbow} ${ARM} ${end}C${ARM} ${tip} 0 ${tip} 0 ${end}Z`
	}
}

export const softEnds = (width: number, size: CapSize, isRolled: boolean, top: number, low: number): CapEnds => {
	const { corner, part } = SIZES[size];
	const side = 13 * part;
	const end = isRolled ? 24 * part : low - 2;
	const tail = isRolled ? 32 * part : low + 1;
	return {
		corner,
		start: `M0 ${end}C0 ${side} ${corner * 0.4} ${top} ${corner} ${top}`,
		right: `C${width - corner * 0.4} ${top} ${width} ${side} ${width} ${end}C${width} ${tail} ${width - corner * 0.45} ${low} ${width - corner} ${low}`,
		left: `C${corner * 0.45} ${low} 0 ${tail} 0 ${end}Z`
	}
}