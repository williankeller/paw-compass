// Daily calorie math using the standard veterinary formulas: resting energy
// requirement RER = 70 * (kg ^ 0.75) kcal/day, multiplied by a life-stage
// factor (MER). Factors follow the commonly published WSAVA/OSU ranges,
// choosing the middle of each range. A starting point, not a prescription:
// body condition and the vet always win.

export type LifeFactor = {
  slug: string;
  factor: number;
};

// Labels live in content/ui/<locale>.json under portions.factors.

export const DOG_FACTORS: LifeFactor[] = [
  { slug: "neutered", factor: 1.6 },
  { slug: "intact", factor: 1.8 },
  { slug: "inactive", factor: 1.3 },
  { slug: "loss", factor: 1.0 },
  { slug: "active", factor: 2.5 },
  { slug: "puppy-young", factor: 3.0 },
  { slug: "puppy", factor: 2.0 },
];

export const CAT_FACTORS: LifeFactor[] = [
  { slug: "neutered", factor: 1.2 },
  { slug: "intact", factor: 1.4 },
  { slug: "inactive", factor: 1.0 },
  { slug: "loss", factor: 0.8 },
  { slug: "kitten", factor: 2.5 },
];

export function restingEnergy(weightKg: number): number {
  if (weightKg <= 0) return 0;
  return 70 * Math.pow(weightKg, 0.75);
}

export function dailyCalories(weightKg: number, factor: number): number {
  return restingEnergy(weightKg) * factor;
}
