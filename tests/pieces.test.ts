import { describe, expect, it } from "vitest";
import { piecesOf } from "../src/index.ts";
import type { PlacedPiece } from "../src/index.ts";

const corner = { width: 60, top: 4 }
const middle = { width: 40, top: 20 }
const numbersOf = ({ transform }: PlacedPiece): number[] => (transform.match(/-?[\d.]+/g) ?? []).map(Number);
const middles = (pieces: PlacedPiece[]): PlacedPiece[] => pieces.filter(({ kind }) => kind === "middle");

describe("piecesOf", () => {
	it("puts more pieces on a wider card and never stretches them", () => {
		const counts = [140, 300, 906].map(width => middles(piecesOf({ width, radius: 12, overhang: 0, middle, gap: 20 })).length);
		expect(counts).toEqual([2, 4, 15]);
	});

	it("keeps separate pieces between the rounded corners", () => {
		[90, 140, 300, 906].forEach(width => {
			middles(piecesOf({ width, radius: 12, overhang: 0, middle, gap: 20 })).forEach(piece => {
				const [x] = numbersOf(piece);
				expect(x).toBeGreaterThanOrEqual(12);
				expect(x + middle.width).toBeLessThanOrEqual(width - 12);
			});
		});
	});

	it("fills the whole edge with joined pieces", () => {
		[90, 140, 333, 906].forEach(width => {
			const pieces = middles(piecesOf({ width, radius: 12, overhang: 0, middle, isJoined: true }));
			const [x, , scale] = numbersOf(pieces[pieces.length - 1]);
			expect(numbersOf(pieces[0])[0]).toBe(12);
			expect(x + middle.width * scale).toBeCloseTo(width - 12, 1);
		});
	});

	it("keeps the shape of joined pieces", () => {
		[90, 140, 333, 906].forEach(width => {
			middles(piecesOf({ width, radius: 12, overhang: 0, middle, isJoined: true })).forEach(piece => expect(numbersOf(piece)).toHaveLength(3));
		});
	});

	it("mirrors the right corner", () => {
		expect(piecesOf({ width: 300, radius: 12, overhang: 2, corner }).map(numbersOf)).toEqual([[-2, -4, 1], [302, -4, -1, 1]]);
	});

	it("shrinks the corners of a narrow card", () => {
		expect(piecesOf({ width: 80, radius: 12, overhang: 0, corner, middle })).toHaveLength(2);
		expect(numbersOf(piecesOf({ width: 80, radius: 12, overhang: 0, corner, middle })[0])[2]).toBeCloseTo(0.667, 2);
	});
});