import { SIZES } from "./sizes.constant.ts";
import type { Underside } from "./underside.interface.ts";
import { dropsOf, scaled, waves } from "./waves.util.ts";

const LOW = 28;
const DROPS = [35, 40, 34, 37];
const RISES = [27, 26, 28, 26];

export const WAVE: Underside = {
	isRolled: true,
	lowOf: size => LOW * SIZES[size].part,
	pathOf: (start, length, size) => {
		const { part, dropStep } = SIZES[size];
		const low = LOW * part;
		return waves({ x: start, y: low }, dropsOf(start, length, dropStep, scaled(DROPS, part), scaled(RISES, part), low));
	}
}