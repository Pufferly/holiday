import { bendPath } from "./bend-path.util.ts";
import type { Cap, CapCard } from "./cap.interface.ts";
import { capPath, isHugging } from "./cap-path.util.ts";
import { hugInset } from "./shapes/ends.util.ts";
import { SIZES } from "./shapes/sizes.constant.ts";

const PILL_RADIUS = 20;
const PILL_START = -3;
const TOUCH_DEPTH = 8;
const USUAL_TOUCH = 0.7;

const round = (value: number): number => Math.round(value * 10) / 10;

const touchOf = (radius: number): number => (
	radius > TOUCH_DEPTH ? radius - Math.sqrt(radius ** 2 - (radius - TOUCH_DEPTH) ** 2) : 0
);

export const softStart = (radius: number, overhang: number): number => (
	Math.max(-overhang, round(touchOf(radius) - USUAL_TOUCH - overhang))
);

export const capOf = ({ width: cardWidth, radius, size, shape, overhang }: CapCard): Cap => {
	const isHugged = isHugging(size, shape);
	const isBent = radius > PILL_RADIUS && !isHugged;
	const flatStart = isHugged ? hugInset(radius) : softStart(radius, overhang);
	const start = isBent ? PILL_START : flatStart;
	const width = round(cardWidth - start * 2);
	const path = capPath(width, radius, size, shape);
	return { path: isBent ? bendPath(path, start, cardWidth, radius) : path, start, width, shade: SIZES[size].shade }
}