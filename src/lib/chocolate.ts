// Chocolate toxicity math for dogs. Theobromine content per ounce uses the
// high end of published ranges (Merck Veterinary Manual, ASPCA) so the
// estimate errs toward caution. Thresholds are the commonly cited
// methylxanthine doses: mild signs from ~20 mg/kg, cardiac signs from
// ~40 mg/kg, seizures from ~60 mg/kg.

export type ChocolateSlug = "white" | "milk" | "dark" | "baking" | "cocoa";

export type ChocolateType = {
  slug: ChocolateSlug;
  /** mg theobromine per ounce, conservative high end. */
  mgPerOz: number;
};

// Labels live in content/ui/<locale>.json under chocolate.types.
export const CHOCOLATE_TYPES: ChocolateType[] = [
  { slug: "white", mgPerOz: 0.25 },
  { slug: "milk", mgPerOz: 60 },
  { slug: "dark", mgPerOz: 150 },
  { slug: "baking", mgPerOz: 400 },
  { slug: "cocoa", mgPerOz: 800 },
];

export type RiskLevel = "minimal" | "mild" | "moderate" | "high" | "emergency";

// Labels and advice live in content/ui/<locale>.json under chocolate.risk.
export const RISK_TONE: Record<RiskLevel, "safe" | "caution" | "danger"> = {
  minimal: "safe",
  mild: "caution",
  moderate: "caution",
  high: "danger",
  emergency: "danger",
};

/** Theobromine dose in mg/kg for a dog of `weightKg` eating `ounces` of the given type. */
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
