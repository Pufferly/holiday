import type { CapShape } from "../holiday/holiday.interface.ts";
import type { CapSize } from "./cap.interface.ts";
import { DRIPS } from "./shapes/drips.util.ts";
import { hugEnds, softEnds } from "./shapes/ends.util.ts";
import { fringePath } from "./shapes/fringe.util.ts";
import { ICICLES } from "./shapes/icicles.util.ts";
import { SIZES } from "./shapes/sizes.constant.ts";
import type { Underside } from "./shapes/underside.interface.ts";
import { WAVE } from "./shapes/wave.util.ts";
import { hillsOf, scaled, waves } from "./shapes/waves.util.ts";

const TOP = 7;
const HILLS = [3, 12, 2, 11];
const UNDERSIDES: Record<Exclude<CapShape, "fringe">, Underside> = { wave: WAVE, icicles: ICICLES, drips: DRIPS }

export const isHugging = (size: CapSize, shape: CapShape): boolean => size === "small" && shape !== "fringe";

export const capPath = (width: number, radius: number, size: CapSize, shape: CapShape): string => {
	if (shape === "fringe") return fringePath(width, size);
	const { part, hillStep } = SIZES[size];
	const { lowOf, pathOf, isRolled } = UNDERSIDES[shape];
	const top = TOP * part;
	const low = lowOf(size);
	const { corner, start, right, left } = isHugging(size, shape) ? hugEnds(width, radius, top, low) : softEnds(width, size, isRolled, top, low);
	const length = width - 2 * corner;
	return [
		start,
		waves({ x: corner, y: top }, hillsOf(corner, length, hillStep, scaled(HILLS, part), top)),
		right,
		pathOf(width - corner, length, size),
		left
	].join("");
}