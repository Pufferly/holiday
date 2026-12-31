import { describe, expect, it } from "vitest";
import { accentOf, capAt, decorOf, effectOf, HOLIDAY_STYLES, outfitsOf, USUAL_EFFECT } from "../src/index.ts";
import type { Holiday } from "../src/index.ts";

const winter: Holiday = { from: "12-15", to: "01-07", theme: "winter", color: null, decor: null, effect: null, elements: [] }
const own: Holiday = { ...winter, theme: null, color: "#D9691A" }
const leaf = { place: "effect", image: "/leaf" } as const;

describe("styles", () => {
	it("takes the look from the style when the holiday sets nothing", () => {
		expect(decorOf(winter)).toBe(HOLIDAY_STYLES.winter.decor);
		expect(accentOf(winter)).toEqual(HOLIDAY_STYLES.winter.accent);
		expect(outfitsOf(winter)).toEqual(["hat", "bow"]);
	});

	it("works for a holiday without a ready style", () => {
		expect(decorOf(own)).toBe(HOLIDAY_STYLES.usual.decor);
		expect(accentOf(own)).toEqual(["#D9691A", "#E38F53", "#EAAD81"]);
		expect(outfitsOf(own)).toEqual([]);
		expect(outfitsOf({ ...own, elements: [{ place: "hat", image: "/hat" }] })).toEqual(["hat"]);
		expect(effectOf(own)).toEqual({ effect: null, isPlain: false });
	});

	it("finds the cap of a place", () => {
		const decor = {
			...HOLIDAY_STYLES.usual.decor,
			cap: "#7DDB3F",
			capShapes: { window: "drips", account: "own-web", news: "own-lost", player: "none", packs: "none", contacts: "none", support: "wave" },
			ownCaps: [{ id: "own-web", name: "Web", code: "<svg><path fill=\"var(--web, #fff)\"/></svg>" }],
			codeColors: { web: "#EEEEEE" }
		} as const;
		const holiday = { theme: null, decor: { ...decor, ownCaps: [...decor.ownCaps] } }
		expect(capAt(decorOf(holiday), "window")).toMatchObject({ shape: "drips", color: "#7DDB3F", shade: "#5EA42F" });
		expect(capAt(decorOf(holiday), "account")?.picture).toBe("<svg xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#EEEEEE\"/></svg>");
		expect(capAt(decorOf(holiday), "news")).toBeNull();
		expect(capAt(decorOf(holiday), "player")).toBeNull();
		expect(capAt(decorOf(winter), "account")).toMatchObject({ shape: "fringe", shade: "#BFE3FB" });
	});

	it("chooses between plain snow, pictures and own effects", () => {
		expect(effectOf(winter)).toEqual({ effect: null, isPlain: true });
		expect(effectOf({ ...winter, elements: [leaf] })).toEqual({ effect: USUAL_EFFECT, isPlain: false });
		expect(effectOf({ ...winter, effect: { ...USUAL_EFFECT, kind: "none" } })).toEqual({ effect: null, isPlain: false });
		expect(effectOf({ ...own, effect: { ...USUAL_EFFECT, kind: "code", code: " " } }).effect).toBeNull();
		expect(effectOf({ ...own, effect: USUAL_EFFECT }).effect).toBe(USUAL_EFFECT);
	});
});