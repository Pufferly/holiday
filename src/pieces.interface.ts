export interface CapPiece {
	width: number;
	top: number;
}

export interface PieceCard {
	width: number;
	radius: number;
	overhang: number;
	corner?: CapPiece;
	middle?: CapPiece;
	gap?: number;
	isJoined?: boolean;
}

export interface PlacedPiece {
	kind: "corner" | "middle";
	transform: string;
}