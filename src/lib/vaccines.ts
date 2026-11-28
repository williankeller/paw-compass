// Typical vaccine timelines for puppies and kittens, following the AAHA
// canine and AAHA/AAFP feline guideline patterns. Real schedules vary with
// region, risk, and the vet's judgment; rabies timing is set by state law.
// This powers an educational timeline, not a medical record.

export type VaccineEvent = {
  /** Age window start, in weeks. */
  fromWeeks: number;
  /** Age window end, in weeks (same as fromWeeks for point events). */
  toWeeks: number;
  title: string;
  items: string[];
  core: boolean;
  note?: string;
};

export const DOG_SCHEDULE: VaccineEvent[] = [
  {
    fromWeeks: 6,
    toWeeks: 8,
    title: "First puppy visit",
    items: ["DHPP #1 (distemper, hepatitis, parainfluenza, parvo)"],
    core: true,
    note: "Also the deworming and general health check visit.",
  },
  {
    fromWeeks: 10,
    toWeeks: 12,
    title: "Second round",
    items: ["DHPP #2", "Leptospirosis (often recommended)", "Bordetella (if daycare or boarding)"],
    core: true,
  },
  {
    fromWeeks: 14,
    toWeeks: 16,
    title: "Third round + rabies",
    items: ["DHPP #3", "Rabies (required by law)", "Leptospirosis booster"],
    core: true,
    note: "Full protection arrives about two weeks after this visit.",
  },
  {
    fromWeeks: 52,
    toWeeks: 68,
    title: "One-year boosters",
    items: ["DHPP booster", "Rabies booster", "Lepto / Bordetella as advised"],
    core: true,
  },
  {
    fromWeeks: 156,
    toWeeks: 156,
    title: "Adult boosters",
    items: ["DHPP every 3 years", "Rabies every 1-3 years per state law"],
    core: true,
    note: "Your vet may adjust with titers or local requirements.",
  },
];

export const CAT_SCHEDULE: VaccineEvent[] = [
  {
    fromWeeks: 6,
    toWeeks: 8,
    title: "First kitten visit",
    items: ["FVRCP #1 (rhinotracheitis, calicivirus, panleukopenia)"],
    core: true,
    note: "Also the deworming and general health check visit.",
  },
  {
    fromWeeks: 10,
    toWeeks: 12,
    title: "Second round",
    items: ["FVRCP #2", "FeLV (recommended for all kittens)"],
    core: true,
  },
  {
    fromWeeks: 14,
    toWeeks: 16,
    title: "Third round + rabies",
    items: ["FVRCP #3", "Rabies (required in most states)", "FeLV booster"],
    core: true,
  },
  {
    fromWeeks: 52,
    toWeeks: 68,
    title: "One-year boosters",
    items: ["FVRCP booster", "Rabies booster", "FeLV for outdoor cats"],
    core: true,
  },
  {
    fromWeeks: 156,
    toWeeks: 156,
    title: "Adult boosters",
    items: ["FVRCP every 3 years", "Rabies every 1-3 years per state law"],
    core: true,
    note: "Indoor-only cats still need core vaccines.",
  },
];

export function scheduleFor(species: string): VaccineEvent[] | null {
  if (species === "dog") return DOG_SCHEDULE;
  if (species === "cat") return CAT_SCHEDULE;
  return null;
}

export function addWeeks(date: Date, weeks: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + weeks * 7);
  return d;
}
