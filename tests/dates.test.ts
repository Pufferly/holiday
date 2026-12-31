import { describe, expect, it } from "vitest";
import { activeOf, endOf, isWithin, nextStartOf, startOf, untilTomorrow } from "../src/index.ts";

const newYear = { from: "12-15", to: "01-07" }
const halloween = { from: "10-25", to: "11-01" }
const leap = { from: "02-20", to: "02-29" }

describe("dates", () => {
	it("finds the holiday of the day, also over the new year", () => {
		const nameOf = (now: Date) => activeOf([newYear, halloween], now);
		expect(nameOf(new Date(2026, 11, 31))).toBe(newYear);
		expect(nameOf(new Date(2027, 0, 7, 23, 59))).toBe(newYear);
		expect(nameOf(new Date(2027, 0, 8))).toBeNull();
		expect(nameOf(new Date(2027, 9, 31))).toBe(halloween);
	});

	it("shows the holiday that started earlier", () => {
		const party = { from: "12-31", to: "01-01" }
		expect(activeOf([party, newYear], new Date(2026, 11, 31))).toBe(newYear);
		expect(activeOf([party, newYear], new Date(2027, 0, 1))).toBe(newYear);
	});

	it("knows when a holiday starts and ends", () => {
		const now = new Date(2026, 11, 31);
		expect(startOf(newYear, now)).toEqual(new Date(2026, 11, 15));
		expect(endOf(newYear, now)).toEqual(new Date(2027, 0, 8));
		expect(nextStartOf(newYear, now)).toEqual(new Date(2027, 11, 15));
		expect(startOf(newYear, new Date(2027, 0, 2))).toEqual(new Date(2026, 11, 15));
	});

	it("ends on time in years without 29 February", () => {
		expect(endOf(leap, new Date(2027, 1, 25))).toEqual(new Date(2027, 2, 1));
		expect(endOf(leap, new Date(2028, 1, 25))).toEqual(new Date(2028, 2, 1));
		expect(isWithin("03-01", leap)).toBe(false);
	});

	it("counts days by UTC for the server", () => {
		const now = new Date(Date.UTC(2027, 0, 7, 23, 59));
		expect(activeOf([newYear], now, "utc")).toBe(newYear);
		expect(activeOf([newYear], new Date(now.getTime() + 60_000), "utc")).toBeNull();
		expect(endOf(newYear, now, "utc")).toEqual(new Date(Date.UTC(2027, 0, 8)));
		expect(untilTomorrow(now, "utc")).toBe(60_000);
	});
});