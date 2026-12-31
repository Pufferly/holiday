import type { HolidayEffect } from "../holiday/holiday.interface.ts";

const ALONG_STEP = 0.7548776662;
const ACROSS_STEP = 0.569840291;
const CALM_TIME = 3;

export interface EffectProgress {
	time: number;
	travel: number;
	angle: number;
}

export interface Particle {
	x: number;
	y: number;
	side: number;
	angle: number;
	opacity: number;
}

type Flight = Pick<HolidayEffect, "count" | "size" | "sway" | "way">;

export const NEW_PROGRESS: EffectProgress = { time: CALM_TIME, travel: 0, angle: 0 }

const partOf = (index: number, step: number): number => (index + 1) * step % 1;

export const movedOn = ({ time, travel, angle }: EffectProgress, { speed, spin }: Pick<HolidayEffect, "speed" | "spin">, passed: number): EffectProgress => (
	{ time: time + passed, travel: travel + passed * speed, angle: angle + passed * spin }
);

export const particlesOf = ({ count, size, sway, way }: Flight, { time, travel, angle }: EffectProgress, width: number, height: number): Particle[] => {
	const [length, breadth] = way === "side" ? [width, height] : [height, width];
	return Array.from({ length: count }, (_item, index) => {
		const pace = 0.7 + index * 7 % 10 / 16;
		const along = (partOf(index, ALONG_STEP) * (length + 2 * size) + travel * pace) % (length + 2 * size) - size;
		const across = partOf(index, ACROSS_STEP) * breadth + Math.sin(time * 1.2 + index * 2) * sway / 4;
		const [x, y] = way === "side" ? [along, across] : [across, way === "up" ? height - along : along];
		return {
			x,
			y,
			side: size * (0.6 + index * 3 % 5 / 10),
			angle: index % 2 ? angle : -angle,
			opacity: Math.min(1, 0.5 + index * 3 % 5 / 10)
		}
	});
}