import type { CapSize } from "../cap.interface.ts";
import { SIZES } from "./sizes.constant.ts";
import { dropsOf, hillsOf, scaled, short, waves } from "./waves.util.ts";

const HILLS = [5.2, 2.3, 3.6, 4.5, 3.7, 4, 2.5, 4.3, 1.7];
const DROPS = [22.3, 22.6, 22.9, 21.7, 21.5, 22.8, 21.4, 21, 21.7, 20.8, 22.1, 21.2, 23.2, 23.4, 21.3];
const RISES = [16.5, 16.2, 16.8, 15.3, 15.2, 16.7, 15.8, 14.6, 16.8, 15.2, 15.8, 15.6, 15.8, 15.5, 15.4];

export const fringePath = (width: number, size: CapSize): string => {
	const part = SIZES[size].fringe;
	const at = (value: number) => short(value * part);
	const [top, low, right] = [17, 32, 20].map(at);
	return [
		`M${at(3)} ${at(28)}C0 ${at(16)} ${at(5)} ${at(7)} ${top} ${at(5)}`,
		waves({ x: top, y: at(5) }, hillsOf(top, width - 2 * top, 90 * part, scaled(HILLS, part), at(5))),
		`C${width - at(5)} ${at(7)} ${width} ${at(16)} ${width - at(3)} ${at(28)}C${width - at(4)} ${at(32)} ${width - at(8)} ${at(32)} ${width - at(9)} ${at(27)}`,
		`C${width - at(10)} ${at(21)} ${width - at(14)} ${at(17)} ${width - right} ${at(17)}`,
		waves({ x: width - right, y: at(17) }, dropsOf(width - right, width - low - right, 42 * part, scaled(DROPS, part), scaled(RISES, part), at(16))),
		`C${at(18)} ${at(15)} ${at(10)} ${at(20)} ${at(9)} ${at(27)}C${at(8)} ${at(32)} ${at(4)} ${at(32)} ${at(3)} ${at(28)}Z`
	].join("");
}