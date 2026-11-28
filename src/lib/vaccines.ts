// Typical vaccine timelines for puppies and kittens, following the AAHA
// canine and AAHA/AAFP feline guideline patterns. Real schedules vary with
// region, risk, and the vet's judgment; rabies timing is set by local law.
// This powers an educational timeline, not a medical record.
//
// Titles, vaccine lists, and notes live in content/ui/<locale>.json under
// vaccines.events.<species>.<id>.

export type VaccineEventId = "first" | "second" | "third" | "year" | "adult";

export type VaccineEvent = {
  id: VaccineEventId;
  /** Age window start, in weeks. */
  fromWeeks: number;
  /** Age window end, in weeks (same as fromWeeks for point events). */
  toWeeks: number;
  core: boolean;
};

const SCHEDULE: VaccineEvent[] = [
  { id: "first", fromWeeks: 6, toWeeks: 8, core: true },
  { id: "second", fromWeeks: 10, toWeeks: 12, core: true },
  { id: "third", fromWeeks: 14, toWeeks: 16, core: true },
  { id: "year", fromWeeks: 52, toWeeks: 68, core: true },
  { id: "adult", fromWeeks: 156, toWeeks: 156, core: true },
];

// Dogs and cats share the same windows today; the vaccines differ.
export const DOG_SCHEDULE: VaccineEvent[] = SCHEDULE;
export const CAT_SCHEDULE: VaccineEvent[] = SCHEDULE;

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
