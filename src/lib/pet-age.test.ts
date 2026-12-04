import { describe, expect, it } from "vitest";
import en from "../../content/ui/en.json";
import ptBR from "../../content/ui/pt-BR.json";
import {
  ageYearsFromBirthdate,
  catLifeStage,
  catToHumanYears,
  dogLifeStage,
  dogToHumanYears,
  formatPetAge,
} from "./pet-age";

describe("dogToHumanYears", () => {
  it("counts the first year as 15 and the second as 24, for every size", () => {
    for (const size of ["small", "medium", "large", "giant"] as const) {
      expect(dogToHumanYears(1, size)).toBe(15);
      expect(dogToHumanYears(2, size)).toBe(24);
    }
    expect(dogToHumanYears(0.5)).toBe(7.5);
  });

  it("matches the AAHA/Zoetis chart", () => {
    expect(dogToHumanYears(3, "small")).toBe(28);
    expect(dogToHumanYears(3, "medium")).toBe(28);
    expect(dogToHumanYears(3, "large")).toBe(30);
    expect(dogToHumanYears(3, "giant")).toBe(32);
    expect(dogToHumanYears(10, "large")).toBe(66);
    expect(dogToHumanYears(16, "large")).toBe(99);
    expect(dogToHumanYears(20, "large")).toBe(120);
    expect(dogToHumanYears(10, "giant")).toBe(78);
    expect(dogToHumanYears(16, "giant")).toBe(123);
    expect(dogToHumanYears(20, "small")).toBe(96);
    expect(dogToHumanYears(20, "medium")).toBe(105);
  });

  it("interpolates between chart rows", () => {
    expect(dogToHumanYears(10.5, "large")).toBe(69);
  });

  it("continues past the chart at its last yearly step", () => {
    expect(dogToHumanYears(17, "giant")).toBe(131);
    expect(dogToHumanYears(21, "small")).toBe(100);
  });

  it("returns 0 for zero or negative ages", () => {
    expect(dogToHumanYears(0)).toBe(0);
    expect(dogToHumanYears(-1)).toBe(0);
  });
});

describe("catToHumanYears", () => {
  it("matches the AAHA/Zoetis chart", () => {
    expect(catToHumanYears(0.5)).toBe(10);
    expect(catToHumanYears(1)).toBe(15);
    expect(catToHumanYears(2)).toBe(24);
    expect(catToHumanYears(3)).toBe(28);
    expect(catToHumanYears(21)).toBe(100);
  });
});

describe("life stages", () => {
  it("moves a medium dog through every stage", () => {
    expect(dogLifeStage(0.5)).toBe("puppy");
    expect(dogLifeStage(4)).toBe("adult");
    expect(dogLifeStage(5)).toBe("mature");
    expect(dogLifeStage(9)).toBe("senior");
    expect(dogLifeStage(12)).toBe("geriatric");
  });

  it("makes giant dogs senior sooner than small dogs", () => {
    expect(dogLifeStage(7, "giant")).toBe("senior");
    expect(dogLifeStage(7, "small")).toBe("mature");
  });

  it("follows the 2021 AAHA/AAFP feline life stages", () => {
    expect(catLifeStage(0.5)).toBe("kitten");
    expect(catLifeStage(1)).toBe("youngAdult");
    expect(catLifeStage(6.9)).toBe("youngAdult");
    expect(catLifeStage(7)).toBe("mature");
    expect(catLifeStage(9.9)).toBe("mature");
    expect(catLifeStage(10)).toBe("senior");
    expect(catLifeStage(20)).toBe("senior");
  });

  it.each([
    ["en", en],
    ["pt-BR", ptBR],
  ])("has a %s label for every stage", (_, messages) => {
    for (const stage of ["kitten", "youngAdult", "mature", "senior"] as const) {
      expect(messages.petAge.stages[stage]).toBeTruthy();
    }
  });
});

describe("ageYearsFromBirthdate", () => {
  const now = new Date("2026-06-01T00:00:00");

  it("returns fractional years", () => {
    expect(ageYearsFromBirthdate("2024-06-01", now)).toBeCloseTo(2, 2);
  });

  it("rejects invalid and future dates", () => {
    expect(ageYearsFromBirthdate("not-a-date", now)).toBeNull();
    expect(ageYearsFromBirthdate("2027-01-01", now)).toBeNull();
  });
});

describe("formatPetAge", () => {
  it.each([
    [0.05, "about 1 month"],
    [0.5, "6 months"],
    [1, "1 year"],
    [2.25, "2 years, 3 months"],
    [3 + 1 / 12 + 0.001, "3 years, 1 month"],
  ])("%d years reads as %s", (years, label) => {
    expect(formatPetAge(years, en.petAge.age)).toBe(label);
  });

  it.each([
    [0.5, "6 meses"],
    [1, "1 ano"],
    [2.25, "2 anos e 3 meses"],
    [3 + 1 / 12 + 0.001, "3 anos e 1 mês"],
  ])("%d years reads as %s in Portuguese", (years, label) => {
    expect(formatPetAge(years, ptBR.petAge.age)).toBe(label);
  });
});
