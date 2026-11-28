// Safety verdicts shared by foods and plants. Kept free of server-only code so
// client components can import it.

export type Verdict = "safe" | "caution" | "danger";

export const VERDICT_LABEL: Record<Verdict, string> = {
  safe: "Generally safe",
  caution: "Use caution",
  danger: "Dangerous",
};

/** Sort rank: dangers first, then cautions, then safe. */
export const VERDICT_RANK: Record<Verdict, number> = {
  danger: 0,
  caution: 1,
  safe: 2,
};
