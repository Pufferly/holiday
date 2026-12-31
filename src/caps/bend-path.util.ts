type Point = [x: number, y: number];

const STEPS = 16;
const EDGE_DEPTH = 0.5;
const EDGE_CURVE = 2.6;
const round = (value: number): number => Math.round(value * 10) / 10;
const pointsOf = (command: string): Point[] => (
	[...command.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)])
);

const pointAt = (points: Point[], part: number): Point => {
	if (points.length === 1) return points[0];
	const between = points.slice(1).map(([x, y], index): Point => {
		const [fromX, fromY] = points[index];
		return [fromX + (x - fromX) * part, fromY + (y - fromY) * part];
	});
	return pointAt(between, part);
}

export const bendPath = (path: string, start: number, width: number, radius: number): string => {
	const insideOf = (x: number) => Math.min(x + start, width - x - start, radius);
	const bend = ([x, y]: Point) => `${round(x)} ${round(y + radius * EDGE_DEPTH * (1 - insideOf(x) / radius) ** EDGE_CURVE)}`;
	let last: Point[] = [];

	const commands = (path.match(/[MCQ][^MCQZ]+/g) ?? []).map(command => {
		const points = [...last, ...pointsOf(command)];
		last = points.slice(-1);
		if (points.every(([x]) => insideOf(x) === radius)) return command;
		if (points.length === 1) return `M${bend(points[0])}`;
		return Array.from({ length: STEPS }, (_item, index) => `L${bend(pointAt(points, (index + 1) / STEPS))}`).join("");
	});
	return `${commands.join("")}Z`;
}