import { describe, expect, it } from "vitest";
import { capOf } from "../src/index.ts";
import type { CapShape, CapSize } from "../src/index.ts";

const SHAPES: CapShape[] = ["wave", "fringe", "icicles", "drips"];
const SIZES: CapSize[] = ["small", "medium", "large"];
const cards = SHAPES.flatMap(shape => SIZES.flatMap(size => [0, 8, 12, 20, 45].flatMap(radius => [140, 300, 906].map(width => (
	{ shape, size, radius, width, overhang: 5 }
)))));

const pointsOf = (path: string): number[][] => [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);

describe("capOf", () => {
	it("draws a whole path for every card", () => {
		cards.forEach(card => expect(capOf(card).path).toMatch(/^M[-\d. CQLM]+Z$/));
	});

	it("keeps the cap over the card", () => {
		cards.forEach(card => {
			const { path, start, width } = capOf(card);
			expect(start * 2 + width).toBeCloseTo(card.width, 0);
			pointsOf(path).forEach(([x]) => {
				expect(x).toBeGreaterThanOrEqual(-0.1);
				expect(x).toBeLessThanOrEqual(width + 0.1);
			});
		});
	});

	it("moves the ends inwards on rounder cards", () => {
		const starts = [0, 12, 16, 20].map(radius => capOf({ width: 300, radius, size: "medium", shape: "wave", overhang: 5 }).start);
		expect(starts).toEqual([-5, -5, -3.6, -1.7]);
	});

	it("hugs the corners only with thin caps", () => {
		const start = (size: CapSize) => capOf({ width: 300, radius: 12, size, shape: "wave", overhang: 5 }).start;
		expect(SIZES.map(start)).toEqual([-3, -5, -5]);
	});
});