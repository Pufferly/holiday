import type { CapPiece, PieceCard, PlacedPiece } from "./pieces.interface.ts";

const round = (value: number): number => Math.round(value * 1000) / 1000;

const placeCorners = ({ top }: CapPiece, cardWidth: number, overhang: number, scale: number): PlacedPiece[] => {
	const y = round(-top * scale);
	return [
		{ kind: "corner", transform: `translate(${-overhang} ${y}) scale(${round(scale)})` },
		{ kind: "corner", transform: `translate(${round(cardWidth + overhang)} ${y}) scale(${round(-scale)} ${round(scale)})` }
	];
}

const placeJoined = ({ width, top }: CapPiece, start: number, length: number): PlacedPiece[] => {
	const count = Math.max(1, Math.round(length / width));
	const step = length / count;
	const scale = step / width;
	return Array.from({ length: count }, (_item, index) => (
		{ kind: "middle", transform: `translate(${round(start + step * index)} ${round(-top * scale)}) scale(${round(scale)})` }
	));
}

const placeApart = ({ width, top }: CapPiece, start: number, length: number, gap: number): PlacedPiece[] => {
	const count = Math.floor((length + gap) / (width + gap));
	const space = (length - width * count) / (count + 1);
	return Array.from({ length: count }, (_item, index) => (
		{ kind: "middle", transform: `translate(${round(start + space + (width + space) * index)} ${-top})` }
	));
}

export const piecesOf = ({ width, radius, overhang, corner, middle, gap = 0, isJoined = false }: PieceCard): PlacedPiece[] => {
	const scale = corner ? Math.min(1, (width / 2 + overhang) / corner.width) : 1;
	const start = corner ? corner.width * scale - overhang : Math.min(radius, width / 2);
	const length = width - start * 2;
	const place = isJoined ? placeJoined : placeApart;
	return [
		...(corner ? placeCorners(corner, width, overhang, scale) : []),
		...(middle && length > 0 ? place(middle, start, length, gap) : [])
	];
}