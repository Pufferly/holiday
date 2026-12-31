import { SIZES } from "./sizes.constant.ts";
import type { Underside } from "./underside.interface.ts";
import { short } from "./waves.util.ts";

const LENGTHS = [0.55, 1, 0.4, 0.75, 0.3, 0.9, 0.5];

export const ICICLES: Underside = {
	isRolled: false,
	lowOf: size => SIZES[size].icicleBase,
	pathOf: (start, length, size) => {
		const { icicleStep, icicleBase, icicleLength } = SIZES[size];
		const count = Math.max(1, Math.round(length / icicleStep));
		const step = length / count;
		return Array.from({ length: count }, (_item, index) => {
			const x = start - step * index;
			const tip = short(icicleBase + icicleLength * LENGTHS[index % LENGTHS.length]);
			const bend = short(icicleBase + 1);
			return `Q${short(x - step * 0.36)} ${bend} ${short(x - step / 2)} ${tip}Q${short(x - step * 0.64)} ${bend} ${short(x - step)} ${icicleBase}`;
		}).join("");
	}
}