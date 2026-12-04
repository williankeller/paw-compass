import { describe, expect, it } from "vitest";
import { CHOCOLATE_TYPES, riskLevel, theobromineDose } from "./chocolate";

const type = (slug: string) => CHOCOLATE_TYPES.find((t) => t.slug === slug)!;

describe("theobromineDose", () => {
  it("divides total methylxanthines by body weight", () => {
    // 2 oz milk chocolate = 128 mg methylxanthines, for a 10 kg dog.
    expect(theobromineDose(10, 2, type("milk"))).toBe(12.8);
  });

  it("returns 0 for a missing or invalid weight instead of dividing by zero", () => {
    expect(theobromineDose(0, 2, type("dark"))).toBe(0);
    expect(theobromineDose(-5, 2, type("dark"))).toBe(0);
  });
});

describe("riskLevel", () => {
  it.each([
    [0, "minimal"],
    [9.99, "minimal"],
    [10, "mild"],
    [19.99, "mild"],
    [20, "moderate"],
    [40, "high"],
    [60, "emergency"],
    [500, "emergency"],
  ])("%d mg/kg is %s", (dose, level) => {
    expect(riskLevel(dose)).toBe(level);
  });
});

describe("CHOCOLATE_TYPES", () => {
  it("uses Merck's total methylxanthine figures in mg per ounce", () => {
    expect(Object.fromEntries(CHOCOLATE_TYPES.map((t) => [t.slug, t.mgPerOz]))).toEqual({
      white: 1.1,
      milk: 64,
      dark: 160,
      baking: 440,
      cocoa: 807,
    });
  });

  it("is ordered from least to most potent", () => {
    const mg = CHOCOLATE_TYPES.map((t) => t.mgPerOz);
    expect(mg).toEqual([...mg].sort((a, b) => a - b));
  });
});
