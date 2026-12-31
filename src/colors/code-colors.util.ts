const CODE_COLOR = /var\(\s*--([a-z][a-z0-9-]*)\s*,\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\s*\)/gi;
const NAMESPACE = "xmlns=\"http://www.w3.org/2000/svg\"";

type CodeColors = Record<string, string>;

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