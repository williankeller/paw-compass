// Poison-control hotlines, read from content/hotlines.json. Hotlines depend on
// the visitor's country, not their language, so they are keyed by region. The
// site serves the US today; add a region only with numbers checked against an
// official source.
//
// Client-safe: this is a static JSON import, no file system access.

import data from "../../content/hotlines.json";
import { hotlinesSchema } from "./content/schemas";

const HOTLINES = hotlinesSchema.parse(data);

export type Hotline = (typeof HOTLINES)[string][string];

const US = HOTLINES.US;
if (!US?.aspca || !US?.pph) {
  throw new Error("content/hotlines.json must define US.aspca and US.pph");
}

/** Poison-control hotlines shown on every safety page. */
export const POISON_HOTLINES = { aspca: US.aspca, pph: US.pph };

/** tel: link for a display-formatted phone number. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/\D/g, "")}`;
}
