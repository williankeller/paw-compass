// Daily calorie math using the standard veterinary formulas: resting energy
// requirement RER = 70 * (kg ^ 0.75) kcal/day, multiplied by a life-stage
// factor (MER). Neutered, intact, puppy, and kitten factors are the Merck
// Veterinary Manual's point values. Merck gives 1.4 for obesity-prone dogs;
// the "inactive" 1.3 sits inside the Pet Nutrition Alliance's 1.2-1.4 range,
// and the weight-loss factors (1.0 dogs, 0.8 cats) are the Pet Nutrition
// Alliance's, applied to the pet's ideal weight. The "active" 2.5 is not from
// these sources and is labeled for working dogs, to check with a vet. A
// starting point, not a prescription: body condition and the vet always win.

import type { Source } from "./content/schemas";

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

/** Where the factors were checked. Shown on the calculator page. */
export const PORTION_SOURCES: Source[] = [
  {
    name: "Merck Veterinary Manual: Daily maintenance energy requirements for dogs and cats",
    url: "https://www.merckvetmanual.com/multimedia/table/daily-maintenance-energy-requirements-for-dogs-and-cats",
  },
  {
    name: "Merck Veterinary Manual: Nutritional requirements of small animals",
    url: "https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals",
  },
  {
    name: "Pet Nutrition Alliance: Calculating calories based on pet needs",
    url: "https://petnutritionalliance.org/wp-content/uploads/2023/03/MER.RER_.PNA_.pdf",
  },
  {
    name: "WSAVA Nutritional Assessment Guidelines (2011)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11107980/",
  },
];

export function restingEnergy(weightKg: number): number {
  if (weightKg <= 0) return 0;
  return 70 * Math.pow(weightKg, 0.75);
}

export function dailyCalories(weightKg: number, factor: number): number {
  return restingEnergy(weightKg) * factor;
}
