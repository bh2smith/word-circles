import { describe, expect, test } from "bun:test";
import { seasonalTheme } from "./season";

describe("seasonalTheme", () => {
  test("Christmas covers all of December, in local time", () => {
    expect(seasonalTheme(new Date(2026, 10, 30, 23, 59, 59))).toBeNull();
    expect(seasonalTheme(new Date(2026, 11, 1, 0, 0, 0))).toBe("christmas");
    expect(seasonalTheme(new Date(2026, 11, 31, 23, 59, 59))).toBe("christmas");
    expect(seasonalTheme(new Date(2027, 0, 1, 0, 0, 0))).toBeNull();
  });

  test("Halloween covers all of October", () => {
    expect(seasonalTheme(new Date(2027, 8, 30, 23, 59, 59))).toBeNull();
    expect(seasonalTheme(new Date(2027, 9, 1, 0, 0, 0))).toBe("halloween");
    expect(seasonalTheme(new Date(2027, 9, 31, 23, 59, 59))).toBe("halloween");
    expect(seasonalTheme(new Date(2027, 10, 1, 0, 0, 0))).toBeNull();
  });

  test("Leprechaun covers all of March", () => {
    expect(seasonalTheme(new Date(2028, 1, 29, 23, 59, 59))).toBeNull();
    expect(seasonalTheme(new Date(2028, 2, 1, 0, 0, 0))).toBe("leprechaun");
    expect(seasonalTheme(new Date(2028, 2, 31, 23, 59, 59))).toBe("leprechaun");
    expect(seasonalTheme(new Date(2028, 3, 1, 0, 0, 0))).toBeNull();
  });

  test("comes back every year", () => {
    expect(seasonalTheme(new Date(2031, 11, 24))).toBe("christmas");
    expect(seasonalTheme(new Date(2031, 9, 31))).toBe("halloween");
    expect(seasonalTheme(new Date(2031, 2, 17))).toBe("leprechaun");
  });
});
