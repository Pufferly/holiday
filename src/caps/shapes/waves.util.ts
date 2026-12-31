export interface Point {
	x: number;
	y: number;
}

export const short = (value: number): number => Math.round(value * 10) / 10;

export const waves = (from: Point, points: Point[]): string => points.map((point, index) => {
	const { x, y } = points[index - 1] ?? from;
	const middle = short((x + point.x) / 2);
	return `C${middle} ${short(y)} ${middle} ${short(point.y)} ${short(point.x)} ${short(point.y)}`;
}).join("");

export const hillsOf = (start: number, length: number, step: number, heights: number[], last: number): Point[] => {
	const count = Math.max(1, Math.round(length / step));
	return Array.from({ length: count }, (_item, index) => ({
		x: start + length * (index + 1) / count,
		y: index === count - 1 ? last : heights[index % heights.length]
	}));
}

export const dropsOf = (start: number, length: number, step: number, drops: number[], rises: number[], last: number): Point[] => {
	const count = 2 * Math.max(1, Math.round(length / step));
	return Array.from({ length: count }, (_item, index) => {
		const heights = index % 2 ? rises : drops;
		return { x: start - length * (index + 1) / count, y: index === count - 1 ? last : heights[Math.floor(index / 2) % heights.length] }
	});
}

export const scaled = (heights: number[], part: number): number[] => heights.map(height => height * part);