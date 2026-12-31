import { describe, expect, it } from "vitest";
import { EFFECT_WAYS, movedOn, NEW_PROGRESS, particlesOf, USUAL_EFFECT } from "../src/index.ts";

describe("particlesOf", () => {
	it("keeps every particle near the card in all directions", () => {
		EFFECT_WAYS.forEach(way => [0, 40, 100_000].forEach(travel => {
			const particles = particlesOf({ ...USUAL_EFFECT, way }, { ...NEW_PROGRESS, travel }, 300, 120);
			expect(particles).toHaveLength(USUAL_EFFECT.count);
			particles.forEach(({ x, y }) => {
				expect(x).toBeGreaterThanOrEqual(-6);
				expect(x).toBeLessThanOrEqual(306);
				expect(y).toBeGreaterThanOrEqual(-6);
				expect(y).toBeLessThanOrEqual(126);
			});
		}));
	});

	it("moves down, up and to the side", () => {
		const shiftOf = (way: typeof EFFECT_WAYS[number], axis: "x" | "y") => {
			const effect = { ...USUAL_EFFECT, way, count: 1, sway: 0 }
			const placeOf = (progress: typeof NEW_PROGRESS) => particlesOf(effect, progress, 300, 300)[0][axis];
			return Math.sign(placeOf(movedOn(NEW_PROGRESS, effect, 0.5)) - placeOf(NEW_PROGRESS));
		}
		expect([shiftOf("down", "y"), shiftOf("up", "y"), shiftOf("side", "x")]).toEqual([1, -1, 1]);
	});
});