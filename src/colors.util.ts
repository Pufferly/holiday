const MID_PART = 0.25;
const LIGHT_PART = 0.45;
const SHADE_PART = 0.25;
const MIN_CONTRAST = 2.5;
const MIN_TITLE_CONTRAST = 3;
const WHITE = "#FFFFFF";
const BLACK = "#000000";
const CODE_COLOR = /var\(\s*--([a-z][a-z0-9-]*)\s*,\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\s*\)/gi;
const NAMESPACE = "xmlns=\"http://www.w3.org/2000/svg\"";

type CodeColors = Record<string, string>;

export const channelsOf = (color: string): number[] => [1, 3, 5].map(index => parseInt(color.slice(index, index + 2), 16));

const hexOf = (channels: number[]): string => (
	`#${channels.map(value => Math.round(value).toString(16).padStart(2, "0")).join("")}`.toUpperCase()
);

export const mixColors = (color: string, other: string, part: number): string => {
	const added = channelsOf(other);
	return hexOf(channelsOf(color).map((value, index) => value + (added[index] - value) * part));
}

export const lighten = (color: string, part: number): string => mixColors(color, WHITE, part);

export const darken = (color: string, part = SHADE_PART): string => mixColors(color, BLACK, part);

export const shadesOf = (color: string): string[] => [color, lighten(color, MID_PART), lighten(color, LIGHT_PART)];

const luminanceOf = (color: string): number => {
	const [red, green, blue] = channelsOf(color).map(value => {
		const part = value / 255;
		return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
	});
	return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

const contrastOf = (color: string): number => 1.05 / (luminanceOf(color) + 0.05);

export const isReadable = (color: string): boolean => contrastOf(lighten(color, MID_PART)) >= MIN_CONTRAST;

export const isDeep = (color: string): boolean => contrastOf(color) >= MIN_TITLE_CONTRAST;

const fullColor = (color: string): string => (color.length === 4 ? color.replace(/[0-9a-f]/gi, "$&$&") : color).toUpperCase();

export const colorsIn = (codes: (string | null | undefined)[]): CodeColors => {
	const matches = codes.flatMap(code => [...(code ?? "").matchAll(CODE_COLOR)]);
	return matches.reduce<CodeColors>((colors, [, name, color]) => name in colors ? colors : { ...colors, [name]: fullColor(color) }, {});
}

export const withColors = (code: string, colors: CodeColors | null | undefined): string => (
	code.replace(CODE_COLOR, (_match, name: string, usual: string) => colors?.[name] ?? usual)
);

export const pictureCode = (code: string, colors: CodeColors | null | undefined): string => {
	const picture = withColors(code.trim(), colors);
	return picture.includes("xmlns=") ? picture : picture.replace("<svg", `<svg ${NAMESPACE}`);
}