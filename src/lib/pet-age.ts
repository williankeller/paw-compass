// Pet-to-human age conversion, from the AAHA/Zoetis canine and feline age
// chart (adapted from the AAFP-AAHA Feline Life Stage Guidelines and the Dog
// Owner's Home Veterinary Handbook). Ages between chart rows are interpolated,
// and ages past the last row continue at the chart's last yearly step. Cat life
// stages follow the 2021 AAHA/AAFP Feline Life Stage Guidelines. This is an
// estimate for healthy pets, not a medical measurement.

import type { Source } from "./content/schemas";

export type DogSize = "small" | "medium" | "large" | "giant";

// Labels and weight hints live in content/ui/<locale>.json under petAge.sizes.
export const DOG_SIZES: DogSize[] = ["small", "medium", "large", "giant"];

/** [pet age in years, human-equivalent years] points, in age order. */
type AgeChart = [number, number][];

/** Chart rows for consecutive whole years, starting at age 1. */
const yearly = (humanYears: number[]): AgeChart => humanYears.map((h, i) => [i + 1, h]);

// AAHA/Zoetis chart, dogs: 1 to 20 years (giant dogs stop at 16).
const DOG_CHART: Record<DogSize, AgeChart> = {
  small: yearly([15, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96]),
  medium: yearly([
    15, 24, 28, 33, 37, 42, 47, 51, 56, 60, 65, 69, 74, 78, 83, 87, 92, 96, 101, 105,
  ]),
  large: yearly([
    15, 24, 30, 35, 40, 45, 50, 55, 61, 66, 72, 77, 82, 88, 93, 99, 104, 109, 115, 120,
  ]),
  giant: yearly([15, 24, 32, 37, 42, 49, 56, 64, 71, 78, 86, 93, 101, 108, 115, 123]),
};

// AAHA/Zoetis chart, cats: 6 months is 10, then 1 to 21 years.
const CAT_CHART: AgeChart = [
  [0.5, 10],
  ...yearly([15, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96, 100]),
];

/** Looks up `ageYears` in a chart, starting from (0, 0). */
function fromChart(chart: AgeChart, ageYears: number): number {
  if (ageYears <= 0) return 0;
  const points: AgeChart = [[0, 0], ...chart];
  for (let i = 1; i < points.length; i++) {
    const [age, human] = points[i];
    if (ageYears <= age) {
      const [prevAge, prevHuman] = points[i - 1];
      return prevHuman + ((ageYears - prevAge) / (age - prevAge)) * (human - prevHuman);
    }
  }
  const [lastAge, lastHuman] = points[points.length - 1];
  const [prevAge, prevHuman] = points[points.length - 2];
  return lastHuman + ((ageYears - lastAge) / (lastAge - prevAge)) * (lastHuman - prevHuman);
}

/** Human-equivalent age for a dog of the given age in years (can be fractional). */
export function dogToHumanYears(ageYears: number, size: DogSize = "medium"): number {
  return fromChart(DOG_CHART[size], ageYears);
}

/** Human-equivalent age for a cat of the given age in years (can be fractional). */
export function catToHumanYears(ageYears: number): number {
  return fromChart(CAT_CHART, ageYears);
}

export type LifeStage =
  "puppy" | "kitten" | "youngAdult" | "adult" | "mature" | "senior" | "geriatric";

export function dogLifeStage(
  ageYears: number,
  size: DogSize = "medium",
): Exclude<LifeStage, "kitten" | "youngAdult"> {
  const seniorAt = size === "giant" ? 6 : size === "large" ? 7 : size === "medium" ? 8 : 10;
  if (ageYears < 1) return "puppy";
  if (ageYears < seniorAt * 0.6) return "adult";
  if (ageYears < seniorAt) return "mature";
  if (ageYears < seniorAt + 4) return "senior";
  return "geriatric";
}

/**
 * 2021 AAHA/AAFP feline life stages: kitten up to 1 year, young adult 1 to 6,
 * mature adult 7 to 10, senior over 10.
 */
export function catLifeStage(ageYears: number): "kitten" | "youngAdult" | "mature" | "senior" {
  if (ageYears < 1) return "kitten";
  if (ageYears < 7) return "youngAdult";
  if (ageYears < 10) return "mature";
  return "senior";
}

/** Where the chart and life stages were checked. Shown on the calculator page. */
export const PET_AGE_SOURCES: Source[] = [
  {
    name: "AAHA and Zoetis: Canine and feline age chart",
    url: "https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/canine-life-stage-2019/canine_and_feline_age_chart_poster.pdf",
  },
  {
    name: "2021 AAHA/AAFP Feline Life Stage Guidelines",
    url: "https://catvets.com/life-stage",
  },
];

/** Whole-ish years from a birthdate string (YYYY-MM-DD), or null if invalid/future. */
export function ageYearsFromBirthdate(birthdate: string, now: Date = new Date()): number | null {
  const d = new Date(`${birthdate}T00:00:00`);
  if (Number.isNaN(d.getTime()) || d > now) return null;
  return (now.getTime() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
}

/** Whole years and leftover whole months, for "3 years, 4 months" labels. */
export function splitPetAge(ageYears: number): { years: number; months: number } {
  const years = Math.floor(ageYears);
  return { years, months: Math.floor((ageYears - years) * 12) };
}

/** Age phrases from content/ui/<locale>.json (petAge.age). */
export type AgeLabels = {
  aboutOneMonth: string;
  months: string;
  year: string;
  yearsPlural: string;
  month: string;
  yearsAndMonths: string;
};

/** "3 years, 4 months" style label from fractional years. */
export function formatPetAge(ageYears: number, labels: AgeLabels): string {
  const fill = (template: string, n: number) => template.replace("{n}", String(n));
  const { years, months } = splitPetAge(ageYears);
  if (years === 0) return months <= 1 ? labels.aboutOneMonth : fill(labels.months, months);
  const y = fill(years === 1 ? labels.year : labels.yearsPlural, years);
  if (months === 0) return y;
  const m = fill(months === 1 ? labels.month : labels.months, months);
  return labels.yearsAndMonths.replace("{years}", y).replace("{months}", m);
}
