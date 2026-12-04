// Typical vaccine timelines for puppies and kittens, following the WSAVA 2024
// vaccination guidelines and the 2020 AAHA/AAFP feline vaccination guidelines:
// core doses every 2 to 4 weeks from 6 to 8 weeks of age, with the last one at
// 16 weeks or older, a booster at or after 26 weeks, then adult core boosters
// no more often than every 3 years. Real schedules vary with region, risk, and
// the vet's judgment; rabies timing is set by local law. This powers an
// educational timeline, not a medical record.
//
// Titles, vaccine lists, and notes live in content/ui/<locale>.json under
// vaccines.events.<species>.<id>.

import type { Source } from "./content/schemas";

export type VaccineEventId = "first" | "second" | "third" | "sixMonth" | "year" | "adult";

export type VaccineEvent = {
  id: VaccineEventId;
  /** Age window start, in weeks. */
  fromWeeks: number;
  /** Age window end, in weeks (same as fromWeeks for point events). */
  toWeeks: number;
};

const SCHEDULE: VaccineEvent[] = [
  { id: "first", fromWeeks: 6, toWeeks: 8 },
  { id: "second", fromWeeks: 10, toWeeks: 12 },
  // WSAVA: the last puppy or kitten dose at 16 weeks of age or older.
  { id: "third", fromWeeks: 16, toWeeks: 18 },
  // WSAVA: revaccinate at or after 26 weeks, then no more often than every 3 years.
  { id: "sixMonth", fromWeeks: 26, toWeeks: 26 },
  // Rabies, non-core boosters, and (for cats) the FeLV revaccination.
  { id: "year", fromWeeks: 52, toWeeks: 68 },
  // First adult core booster, 3 years after the 26-week booster.
  { id: "adult", fromWeeks: 26 + 156, toWeeks: 26 + 156 },
];

// Dogs and cats share the same windows today; the vaccines differ.
export const DOG_SCHEDULE: VaccineEvent[] = SCHEDULE;
export const CAT_SCHEDULE: VaccineEvent[] = SCHEDULE;

/** Where the schedule was checked. Shown on the timeline page. */
export const VACCINE_SOURCES: Source[] = [
  {
    name: "WSAVA 2024 Guidelines for the Vaccination of Dogs and Cats",
    url: "https://wsava.org/wp-content/uploads/2024/05/2024-Guidelines-for-the-Vaccination-of-Dogs-and-Cats.pdf",
  },
  {
    name: "2020 AAHA/AAFP Feline Vaccination Guidelines",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11135662/",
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
