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
  it("counts the first year as 15 and the second as 9", () => {
    expect(dogToHumanYears(0.5)).toBe(7.5);
    expect(dogToHumanYears(1)).toBe(15);
    expect(dogToHumanYears(2)).toBe(24);
  });

  it("ages bigger dogs faster after year two", () => {
    expect(dogToHumanYears(3, "small")).toBe(28);
    expect(dogToHumanYears(3, "medium")).toBe(28.5);
    expect(dogToHumanYears(3, "large")).toBe(29);
    expect(dogToHumanYears(3, "giant")).toBe(30);
  });

  it("returns 0 for zero or negative ages", () => {
    expect(dogToHumanYears(0)).toBe(0);
    expect(dogToHumanYears(-1)).toBe(0);
  });
});

describe("catToHumanYears", () => {
  it("adds 4 human years per year after year two", () => {
    expect(catToHumanYears(1)).toBe(15);
    expect(catToHumanYears(2)).toBe(24);
    expect(catToHumanYears(3)).toBe(28);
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

  it("moves a cat through every stage", () => {
    expect(catLifeStage(0.5)).toBe("kitten");
    expect(catLifeStage(3)).toBe("adult");
    expect(catLifeStage(7)).toBe("mature");
    expect(catLifeStage(11)).toBe("senior");
    expect(catLifeStage(15)).toBe("geriatric");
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
