import type { CAP_PLACES, CAP_SHAPES, EFFECT_KINDS, EFFECT_PLACES, EFFECT_WAYS, HOLIDAY_OUTFITS, HOLIDAY_PLACES, HOLIDAY_SURFACES, HOLIDAY_THEMES } from "./holiday.constant.ts";

export type HolidayTheme = typeof HOLIDAY_THEMES[number];
export type HolidayPlace = typeof HOLIDAY_PLACES[number];
export type HolidaySurface = typeof HOLIDAY_SURFACES[number];
export type HolidayOutfit = typeof HOLIDAY_OUTFITS[number];
export type CapShape = typeof CAP_SHAPES[number];
export type CapPlace = typeof CAP_PLACES[number];
export type OwnCapShape = `own-${string}`;
export type CapShapes = Record<CapPlace, CapShape | OwnCapShape | "none">;
export type EffectKind = typeof EFFECT_KINDS[number];
export type EffectWay = typeof EFFECT_WAYS[number];
export type EffectPlace = typeof EFFECT_PLACES[number];

export interface HolidayDates {
	from: string;
	to: string;
}

export interface OwnCap {
	id: string;
	name: string;
	code: string;
}

export interface OutfitSpot {
	size: number;
	x: number;
	y: number;
	turn: number;
}

export interface HolidayDecor {
	surface: HolidaySurface;
	water: string;
	deep: string;
	edge?: string | null;
	cap?: string | null;
	capShapes?: CapShapes | null;
	ownCaps?: OwnCap[] | null;
	codeColors?: Record<string, string> | null;
	outfits?: HolidayOutfit[] | null;
	hatSpot?: OutfitSpot | null;
	bowSpot?: OutfitSpot | null;
	bandStyle?: string | null;
	capStyle?: string | null;
}

export interface HolidayEffect {
	kind: EffectKind;
	count: number;
	size: number;
	speed: number;
	sway: number;
	spin: number;
	way: EffectWay;
	places: EffectPlace[];
	code?: string | null;
}

export interface HolidayElement {
	place: HolidayPlace;
	image: string;
}

export interface Holiday extends HolidayDates {
	theme: HolidayTheme | null;
	color: string | null;
	decor: HolidayDecor | null;
	effect: HolidayEffect | null;
	elements: HolidayElement[];
}