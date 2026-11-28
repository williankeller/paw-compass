// Chocolate toxicity math for dogs. Theobromine content per ounce uses the
// high end of published ranges (Merck Veterinary Manual, ASPCA) so the
// estimate errs toward caution. Thresholds are the commonly cited
// methylxanthine doses: mild signs from ~20 mg/kg, cardiac signs from
// ~40 mg/kg, seizures from ~60 mg/kg.

export type ChocolateType = {
  slug: string;
  label: string;
  /** mg theobromine per ounce, conservative high end. */
  mgPerOz: number;
};

export const CHOCOLATE_TYPES: ChocolateType[] = [
  { slug: "white", label: "White chocolate", mgPerOz: 0.25 },
  { slug: "milk", label: "Milk chocolate", mgPerOz: 60 },
  { slug: "dark", label: "Dark / semi-sweet chocolate", mgPerOz: 150 },
  { slug: "baking", label: "Baking (unsweetened) chocolate", mgPerOz: 400 },
  { slug: "cocoa", label: "Cocoa powder", mgPerOz: 800 },
];

export type RiskLevel = "minimal" | "mild" | "moderate" | "high" | "emergency";

export const RISK_INFO: Record<
  RiskLevel,
  { label: string; tone: "safe" | "caution" | "danger"; advice: string }
> = {
  minimal: {
    label: "Below the usual symptom threshold",
    tone: "safe",
    advice:
      "This dose is below the level that typically causes signs. Watch your dog for the next 12 hours and call your vet if you see vomiting, restlessness, or anything unusual, or if the real amount could be higher than you entered.",
  },
  mild: {
    label: "Mild risk",
    tone: "caution",
    advice:
      "Stomach upset and restlessness are possible at this dose. Call your vet or a poison hotline to be safe: they can tell you whether to watch at home or come in.",
  },
  moderate: {
    label: "Moderate risk",
    tone: "caution",
    advice:
      "Signs are likely at this dose: vomiting, agitation, a racing heart. Call your vet or a poison hotline now: early treatment makes a real difference.",
  },
  high: {
    label: "High risk",
    tone: "danger",
    advice:
      "This is a dangerous dose with a real risk of heart rhythm problems. Contact your vet or an emergency clinic immediately: do not wait for symptoms.",
  },
  emergency: {
    label: "Emergency",
    tone: "danger",
    advice:
      "This dose can cause seizures and can be life-threatening. Go to a veterinary emergency clinic now and call a poison hotline on the way.",
  },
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
