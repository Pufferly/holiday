import { SIZES } from "./sizes.constant.ts";
import type { Underside } from "./underside.interface.ts";
import { short } from "./waves.util.ts";

const LENGTHS = [0.5, 1, 0.25, 0.7, 0.15, 0.85, 0.35];
const STRETCH = 1.4;

export const DRIPS: Underside = {
	isRolled: false,
	lowOf: size => SIZES[size].icicleBase,
	pathOf: (start, length, size) => {
		const { icicleStep, icicleBase, icicleLength } = SIZES[size];
		const count = Math.max(1, Math.round(length / icicleStep));
		const step = length / count;
		return Array.from({ length: count }, (_item, index) => {
			const at = (part: number) => short(start - step * (index + part));
			const tip = short(icicleBase + icicleLength * STRETCH * LENGTHS[index % LENGTHS.length]);
			const neck = short(icicleBase + (tip - icicleBase) * 0.5);
			return `C${at(0.16)} ${icicleBase} ${at(0.22)} ${icicleBase} ${at(0.24)} ${neck}C${at(0.26)} ${tip} ${at(0.74)} ${tip} ${at(0.76)} ${neck}`
				+ `C${at(0.78)} ${icicleBase} ${at(0.84)} ${icicleBase} ${at(1)} ${icicleBase}`;
		}).join("");
	}
}