import { pictureCode } from "../colors/code-colors.util.ts";
import { darken, shadesOf } from "../colors/colors.util.ts";
import { CAP_SHAPES, HOLIDAY_OUTFITS } from "../holiday/holiday.constant.ts";
import type { CapPlace, CapShape, Holiday, HolidayDecor, HolidayEffect, HolidayOutfit, HolidayPlace, OutfitSpot } from "../holiday/holiday.interface.ts";
import { HOLIDAY_STYLES, USUAL_CAPS, USUAL_SPOTS } from "./styles.constant.ts";
import type { HolidayStyle } from "./styles.constant.ts";

const WHITE = "#FFFFFF";
const WHITE_SHADE = "#BFE3FB";

type Styled = Pick<Holiday, "theme" | "decor">;
type WithPictures = Pick<Holiday, "elements">;

interface CapColors {
	color: string;
	shade: string;
}

export type PlacedCap = CapColors & ({ shape: CapShape; picture: null } | { shape: null; picture: string })

export interface ShownEffect {
	effect: HolidayEffect | null;
	isPlain: boolean;
}

export const styleOf = (theme: string | null | undefined): HolidayStyle => (
	theme && Object.hasOwn(HOLIDAY_STYLES, theme) ? HOLIDAY_STYLES[theme as keyof typeof HOLIDAY_STYLES] : HOLIDAY_STYLES.usual
);

export const imageOf = (holiday: WithPictures | null, place: HolidayPlace): string | null => (
	holiday?.elements.find(element => element.place === place)?.image ?? null
);

export const accentOf = ({ theme, color }: Pick<Holiday, "theme" | "color">): string[] => color ? shadesOf(color) : styleOf(theme).accent;

export const decorOf = ({ theme, decor }: Styled): HolidayDecor => decor ?? styleOf(theme).decor;

export const shadeOf = (color: string): string => color.toUpperCase() === WHITE ? WHITE_SHADE : darken(color);

export const capAt = ({ cap: color, capShapes, ownCaps, codeColors }: HolidayDecor, place: CapPlace): PlacedCap | null => {
	const chosen = { ...USUAL_CAPS, ...capShapes }[place];
	if (!color || chosen === "none") return null;
	const shade = shadeOf(color);
	const shape = CAP_SHAPES.find(value => value === chosen);
	if (shape) return { color, shade, shape, picture: null }
	const own = ownCaps?.find(({ id }) => id === chosen);
	return own ? { color, shade, shape: null, picture: pictureCode(own.code, codeColors) } : null;
}

export const effectOf = (holiday: Pick<Holiday, "theme" | "effect"> & WithPictures): ShownEffect => {
	const usual = styleOf(holiday.theme).effect;
	const isPlain = !holiday.effect && usual !== null && imageOf(holiday, "effect") === null;
	const effect = holiday.effect ?? usual;
	const isEmpty = effect?.kind === "none" || effect?.kind === "code" && !effect.code?.trim();
	return { effect: isPlain || isEmpty ? null : effect, isPlain }
}

export const outfitsOf = (holiday: Styled & WithPictures): HolidayOutfit[] => (
	holiday.decor?.outfits ?? HOLIDAY_OUTFITS.filter(outfit => (
		styleOf(holiday.theme).outfits.includes(outfit) || imageOf(holiday, outfit) !== null
	))
);

export const spotOf = (decor: HolidayDecor | null | undefined, outfit: HolidayOutfit): OutfitSpot => (
	(outfit === "hat" ? decor?.hatSpot : decor?.bowSpot) ?? USUAL_SPOTS[outfit]
);