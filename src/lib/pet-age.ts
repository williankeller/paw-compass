// Pet-to-human age conversion. Uses the widely cited veterinary approximation
// (AAHA/AVMA-style): the first year is worth about 15 human years, the second
// about 9 more, and each later year 4 to 6 depending on size (bigger dogs age
// faster). This is an estimate for healthy pets, not a medical measurement.

export type DogSize = "small" | "medium" | "large" | "giant";

export const DOG_SIZES: { slug: DogSize; label: string; hint: string }[] = [
  { slug: "small", label: "Small", hint: "under 20 lb" },
  { slug: "medium", label: "Medium", hint: "20-50 lb" },
  { slug: "large", label: "Large", hint: "50-90 lb" },
  { slug: "giant", label: "Giant", hint: "over 90 lb" },
];

const DOG_YEARLY: Record<DogSize, number> = {
  small: 4,
  medium: 4.5,
  large: 5,
  giant: 6,
};

/** Human-equivalent age for a dog of the given age in years (can be fractional). */
export function dogToHumanYears(ageYears: number, size: DogSize = "medium"): number {
  if (ageYears <= 0) return 0;
  if (ageYears <= 1) return ageYears * 15;
  if (ageYears <= 2) return 15 + (ageYears - 1) * 9;
  return 24 + (ageYears - 2) * DOG_YEARLY[size];
}

/** Human-equivalent age for a cat of the given age in years (can be fractional). */
export function catToHumanYears(ageYears: number): number {
  if (ageYears <= 0) return 0;
  if (ageYears <= 1) return ageYears * 15;
  if (ageYears <= 2) return 15 + (ageYears - 1) * 9;
  return 24 + (ageYears - 2) * 4;
}

export type LifeStage = "puppy" | "kitten" | "adult" | "mature" | "senior" | "geriatric";

export function dogLifeStage(
  ageYears: number,
  size: DogSize = "medium",
): Exclude<LifeStage, "kitten"> {
  const seniorAt = size === "giant" ? 6 : size === "large" ? 7 : size === "medium" ? 8 : 10;
  if (ageYears < 1) return "puppy";
  if (ageYears < seniorAt * 0.6) return "adult";
  if (ageYears < seniorAt) return "mature";
  if (ageYears < seniorAt + 4) return "senior";
  return "geriatric";
}

export function catLifeStage(ageYears: number): Exclude<LifeStage, "puppy"> {
  if (ageYears < 1) return "kitten";
  if (ageYears < 7) return "adult";
  if (ageYears < 11) return "mature";
  if (ageYears < 15) return "senior";
  return "geriatric";
}

export const LIFE_STAGE_LABEL: Record<LifeStage, string> = {
  puppy: "Puppy",
  kitten: "Kitten",
  adult: "Adult",
  mature: "Mature adult",
  senior: "Senior",
  geriatric: "Geriatric",
};

/** Whole-ish years from a birthdate string (YYYY-MM-DD), or null if invalid/future. */
export function ageYearsFromBirthdate(birthdate: string, now: Date = new Date()): number | null {
  const d = new Date(`${birthdate}T00:00:00`);
  if (Number.isNaN(d.getTime()) || d > now) return null;
  return (now.getTime() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
}

/** "3 years, 4 months" style label from fractional years. */
export function formatPetAge(ageYears: number): string {
  const years = Math.floor(ageYears);
  const months = Math.floor((ageYears - years) * 12);
  if (years === 0) return months <= 1 ? "about 1 month" : `${months} months`;
  const y = `${years} year${years === 1 ? "" : "s"}`;
  return months > 0 ? `${y}, ${months} month${months === 1 ? "" : "s"}` : y;
}
