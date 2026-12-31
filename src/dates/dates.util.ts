import type { HolidayDates } from "../holiday/holiday.interface.ts";

export type HolidayClock = "local" | "utc";

const twoDigits = (value: number): string => String(value).padStart(2, "0");

const partsOf = (date: Date, clock: HolidayClock): [year: number, month: number, day: number] => (
	clock === "utc"
		? [date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()]
		: [date.getFullYear(), date.getMonth(), date.getDate()]
);

const dateOf = (year: number, month: number, day: number, clock: HolidayClock): Date => (
	clock === "utc" ? new Date(Date.UTC(year, month, day)) : new Date(year, month, day)
);

const daysIn = (year: number, month: number): number => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

const numbersOf = (day: string): [month: number, day: number] => {
	const [month, date] = day.split("-").map(Number);
	return [month - 1, date];
}

export const dayOf = (now: Date, clock: HolidayClock = "local"): string => {
	const [, month, day] = partsOf(now, clock);
	return `${twoDigits(month + 1)}-${twoDigits(day)}`;
}

export const isWithin = (day: string, { from, to }: HolidayDates): boolean => (
	from <= to ? day >= from && day <= to : day >= from || day <= to
);

export const startOf = ({ from }: HolidayDates, now: Date, clock: HolidayClock = "local"): Date => (
	dateOf(partsOf(now, clock)[0] - (from > dayOf(now, clock) ? 1 : 0), ...numbersOf(from), clock)
);

export const nextStartOf = ({ from }: HolidayDates, now: Date, clock: HolidayClock = "local"): Date => (
	dateOf(partsOf(now, clock)[0] + (from > dayOf(now, clock) ? 0 : 1), ...numbersOf(from), clock)
);

export const endOf = ({ to }: HolidayDates, now: Date, clock: HolidayClock = "local"): Date => {
	const year = partsOf(now, clock)[0] + (dayOf(now, clock) > to ? 1 : 0);
	const [month, day] = numbersOf(to);
	return dateOf(year, month, Math.min(day, daysIn(year, month)) + 1, clock);
}

export const activeOf = <Item extends HolidayDates>(holidays: Item[], now: Date, clock: HolidayClock = "local"): Item | null => (
	holidays
		.filter(holiday => isWithin(dayOf(now, clock), holiday))
		.sort((first, second) => startOf(first, now, clock).getTime() - startOf(second, now, clock).getTime())[0] ?? null
);

export const untilTomorrow = (now: Date, clock: HolidayClock = "local"): number => {
	const [year, month, day] = partsOf(now, clock);
	return dateOf(year, month, day + 1, clock).getTime() - now.getTime();
}