import type { HolidayEffect } from "../holiday/holiday.interface.ts";
import { movedOn, particlesOf } from "./particles.util.ts";
import type { EffectProgress } from "./particles.util.ts";

const DOT_COLOR = "#FFFFFF";
const DOT_PART = 0.75;
const LONGEST_FRAME = 0.1;

export const drawDot = (context: CanvasRenderingContext2D, side: number) => {
	context.fillStyle = DOT_COLOR;
	context.beginPath();
	context.arc(side / 2, side / 2, side * DOT_PART / 2, 0, 2 * Math.PI);
	context.fill();
}

const pictureOf = async (url: string): Promise<HTMLImageElement | null> => {
	const picture = new Image();
	picture.src = url;
	return picture.decode().then(() => picture, () => null);
}

const spriteOf = (size: number, picture: HTMLImageElement | null, ratio: number): HTMLCanvasElement => {
	const sprite = document.createElement("canvas");
	const side = Math.ceil(size * ratio);
	sprite.width = side;
	sprite.height = side;
	const context = sprite.getContext("2d");
	if (!context) return sprite;
	if (picture) {
		const scale = side / Math.max(picture.naturalWidth, picture.naturalHeight);
		const width = picture.naturalWidth * scale;
		const height = picture.naturalHeight * scale;
		context.imageSmoothingQuality = "high";
		context.drawImage(picture, (side - width) / 2, (side - height) / 2, width, height);
	} else {
		drawDot(context, side);
	}
	return sprite;
}

const drawEffect = (canvas: HTMLCanvasElement, sprite: HTMLCanvasElement, effect: HolidayEffect, progress: EffectProgress) => {
	const context = canvas.getContext("2d");
	if (!context) return;
	const ratio = window.devicePixelRatio;
	context.clearRect(0, 0, canvas.width, canvas.height);
	context.imageSmoothingQuality = "high";
	particlesOf(effect, progress, canvas.width / ratio, canvas.height / ratio).forEach(({ x, y, side, angle, opacity }) => {
		context.setTransform(ratio, 0, 0, ratio, x * ratio, y * ratio);
		context.rotate(angle * Math.PI / 180);
		context.globalAlpha = opacity;
		context.drawImage(sprite, -side / 2, -side / 2, side, side);
	});
	context.resetTransform();
	context.globalAlpha = 1;
}

export const playEffect = (canvas: HTMLCanvasElement, effect: HolidayEffect, image: string | null | undefined, progress: EffectProgress): () => void => {
	const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	let sprite: HTMLCanvasElement | null = null;
	let isSeen = false;
	let isStopped = false;
	let frame = 0;
	let last = 0;

	const show = (now: number) => {
		if (!sprite) return;
		const passed = last ? Math.min((now - last) / 1000, LONGEST_FRAME) : 0;
		last = now;
		Object.assign(progress, movedOn(progress, effect, passed));
		drawEffect(canvas, sprite, effect, progress);
		frame = isSeen && !isCalm ? window.requestAnimationFrame(show) : 0;
	}

	const start = () => {
		window.cancelAnimationFrame(frame);
		last = 0;
		if (isSeen) frame = window.requestAnimationFrame(show);
	}

	const sizes = new ResizeObserver(() => {
		const width = Math.round(canvas.clientWidth * window.devicePixelRatio);
		const height = Math.round(canvas.clientHeight * window.devicePixelRatio);
		if (canvas.width !== width) canvas.width = width;
		if (canvas.height !== height) canvas.height = height;
		start();
	});

	const views = new IntersectionObserver(entries => {
		isSeen = entries.some(({ isIntersecting }) => isIntersecting);
		start();
	});

	const prepare = async () => {
		const picture = image ? await pictureOf(image) : null;
		if (isStopped) return;
		sprite = spriteOf(effect.size, picture, window.devicePixelRatio);
		sizes.observe(canvas);
		views.observe(canvas);
	}

	void prepare();

	return () => {
		isStopped = true;
		window.cancelAnimationFrame(frame);
		sizes.disconnect();
		views.disconnect();
	}
}