import { describe, expect, it } from "vitest";
import { foodTextSchema, gearEntrySchema, safetyEntrySchema } from "./schemas";

const entry = { verdict: { dog: "danger", cat: "caution" } };

describe("safetyEntrySchema", () => {
  it("accepts a minimal entry", () => {
    expect(safetyEntrySchema.safeParse(entry).success).toBe(true);
  });

  it("rejects an unknown verdict", () => {
    expect(safetyEntrySchema.safeParse({ verdict: { dog: "fine", cat: "safe" } }).success).toBe(
      false,
    );
  });

  it("rejects misspelled keys instead of ignoring them", () => {
    expect(
      safetyEntrySchema.safeParse({ ...entry, emergencyHerf: "/dog-ate-chocolate" }).success,
    ).toBe(false);
  });

  it("requires https sources", () => {
    const sources = [{ name: "Example", url: "http://example.com" }];
    expect(safetyEntrySchema.safeParse({ ...entry, sources }).success).toBe(false);
  });

  it("rejects external emergency links", () => {
    expect(
      safetyEntrySchema.safeParse({ ...entry, emergencyHref: "https://example.com" }).success,
    ).toBe(false);
  });
});

describe("foodTextSchema", () => {
  const text = {
    name: "Chocolate",
    note: { dog: "Toxic.", cat: "Toxic." },
    symptoms: ["Vomiting"],
    detail: "Why.",
  };

  it("accepts complete text", () => {
    expect(foodTextSchema.safeParse(text).success).toBe(true);
  });

  it("rejects empty strings and empty symptom lists", () => {
    expect(foodTextSchema.safeParse({ ...text, name: "  " }).success).toBe(false);
    expect(foodTextSchema.safeParse({ ...text, symptoms: [] }).success).toBe(false);
  });

  it("does not allow verdicts in a text file", () => {
    expect(
      foodTextSchema.safeParse({ ...text, verdict: { dog: "safe", cat: "safe" } }).success,
    ).toBe(false);
  });
});

describe("gearEntrySchema", () => {
  const pick = { id: "crate", icon: "bi-house-door", species: "dog" };
  const category = { order: 1, icon: "bi-box", color: "purple", picks: [pick] };

  it("accepts a pick without buy links", () => {
    expect(gearEntrySchema.safeParse(category).success).toBe(true);
  });

  it("rejects unknown merchants", () => {
    const buy = [{ merchant: "ebay", url: "https://example.com" }];
    expect(gearEntrySchema.safeParse({ ...category, picks: [{ ...pick, buy }] }).success).toBe(
      false,
    );
  });
});
