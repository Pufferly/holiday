import type { CapShapes, HolidayDecor, HolidayEffect, HolidayOutfit, HolidayTheme, OutfitSpot } from "../holiday/holiday.interface.ts";

export interface HolidayStyle {
	accent: string[];
	decor: HolidayDecor;
	effect: HolidayEffect | null;
	outfits: HolidayOutfit[];
}

export const USUAL_CAPS: CapShapes = {
	window: "wave",
	account: "fringe",
	news: "wave",
	player: "none",
	packs: "none",
	contacts: "none",
	support: "fringe"
}

export const USUAL_SPOTS: Record<HolidayOutfit, OutfitSpot> = {
	hat: { size: 48, x: 42, y: 21, turn: 0 },
	bow: { size: 37, x: 68, y: 27, turn: 0 }
}

export const USUAL_EFFECT: HolidayEffect = {
	kind: "snow",
	count: 44,
	size: 6,
	speed: 22,
	sway: 20,
	spin: 0,
	way: "down",
	places: ["home", "bottom", "menu", "app-card", "app-menu", "support"]
}

export const HOLIDAY_STYLES: Record<HolidayTheme | "usual", HolidayStyle> = {
	usual: {
		accent: ["#0A77FF", "#4095FF", "#77B3FF"],
		decor: { surface: "water", water: "#10A4EE", deep: "#0A5AE0", edge: null, cap: null },
		effect: null,
		outfits: []
	},
	winter: {
		accent: ["#2A74C4", "#4C93DA", "#9FD0F7"],
		decor: { surface: "ice", water: "#5BB4E8", deep: "#2467B5", edge: "#FFFFFF", cap: "#FFFFFF" },
		effect: USUAL_EFFECT,
		outfits: ["hat", "bow"]
	}
}