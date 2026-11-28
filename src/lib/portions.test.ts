import { describe, expect, it } from "vitest";
import { CAT_FACTORS, DOG_FACTORS, dailyCalories, restingEnergy } from "./portions";

describe("restingEnergy", () => {
  it("uses RER = 70 x kg^0.75", () => {
    expect(restingEnergy(1)).toBe(70);
    // 16^0.75 = 8
    expect(restingEnergy(16)).toBeCloseTo(560, 6);
  });

  it("returns 0 for a missing or invalid weight", () => {
    expect(restingEnergy(0)).toBe(0);
    expect(restingEnergy(-3)).toBe(0);
  });
});

describe("dailyCalories", () => {
  it("multiplies RER by the life-stage factor", () => {
    expect(dailyCalories(16, 1.6)).toBeCloseTo(896, 6);
  });
});

describe("life-stage factors", () => {
  it.each([
    ["dog", DOG_FACTORS],
    ["cat", CAT_FACTORS],
  ])("%s factors have unique slugs and positive values", (_, factors) => {
    const slugs = factors.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const f of factors) expect(f.factor).toBeGreaterThan(0);
  });
});
