const MID_PART = 0.25;
const LIGHT_PART = 0.45;
const SHADE_PART = 0.25;
const MIN_CONTRAST = 2.5;
const MIN_TITLE_CONTRAST = 3;
const WHITE = "#FFFFFF";
const BLACK = "#000000";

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