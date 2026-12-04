// Chocolate toxicity math for dogs. Content per ounce is the Merck Veterinary
// Manual's published figure for total methylxanthines (theobromine plus
// caffeine) in each chocolate type. Thresholds are the commonly cited
// methylxanthine doses: mild signs from ~20 mg/kg, cardiac signs from
// ~40 mg/kg, seizures from ~60 mg/kg. The calculator starts its "mild" band at
// 10 mg/kg to stay on the cautious side.

import type { Source } from "./content/schemas";

export type ChocolateSlug = "white" | "milk" | "dark" | "baking" | "cocoa";

export type ChocolateType = {
  slug: ChocolateSlug;
  /** mg of total methylxanthines (theobromine plus caffeine) per ounce, per Merck. */
  mgPerOz: number;
};

// Labels live in content/ui/<locale>.json under chocolate.types.
export const CHOCOLATE_TYPES: ChocolateType[] = [
  { slug: "white", mgPerOz: 1.1 },
  { slug: "milk", mgPerOz: 64 },
  { slug: "dark", mgPerOz: 160 },
  { slug: "baking", mgPerOz: 440 },
  { slug: "cocoa", mgPerOz: 807 },
];

/** Where the figures above were checked. Shown on the calculator page. */
export const CHOCOLATE_SOURCES: Source[] = [
  {
    name: "Merck Veterinary Manual: Chocolate toxicosis in animals",
    url: "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals",
  },
  {
    name: "Pet Poison Helpline: Chocolate",
    url: "https://www.petpoisonhelpline.com/poison/chocolate/",
  },
  {
    name: "ASPCA Animal Poison Control: People foods to avoid feeding your pets",
    url: "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets",
  },
];

export type RiskLevel = "minimal" | "mild" | "moderate" | "high" | "emergency";

// Labels and advice live in content/ui/<locale>.json under chocolate.risk.
export const RISK_TONE: Record<RiskLevel, "safe" | "caution" | "danger"> = {
  minimal: "caution",
  mild: "caution",
  moderate: "caution",
  high: "danger",
  emergency: "danger",
};

/** Methylxanthine dose in mg/kg for a dog of `weightKg` eating `ounces` of the given type. */
export function theobromineDose(weightKg: number, ounces: number, type: ChocolateType): number {
  if (weightKg <= 0) return 0;
  return (ounces * type.mgPerOz) / weightKg;
}

export function riskLevel(mgPerKg: number): RiskLevel {
  if (mgPerKg < 10) return "minimal";
  if (mgPerKg < 20) return "mild";
  if (mgPerKg < 40) return "moderate";
  if (mgPerKg < 60) return "high";
  return "emergency";
}

export const LB_PER_KG = 2.20462;
export const G_PER_OZ = 28.3495;
