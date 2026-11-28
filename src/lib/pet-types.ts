// Pet types for profiles. Client-safe. Display names live in
// content/ui/<locale>.json under myPets.types.

export const PET_TYPES = [
  { slug: "dog", emoji: "\u{1F436}" },
  { slug: "cat", emoji: "\u{1F431}" },
  { slug: "bird", emoji: "\u{1F426}" },
  { slug: "fish", emoji: "\u{1F420}" },
  { slug: "small", emoji: "\u{1F439}" },
  { slug: "reptile", emoji: "\u{1F422}" },
] as const;

export type PetTypeSlug = (typeof PET_TYPES)[number]["slug"];

const BY_SLUG = new Map(PET_TYPES.map((p) => [p.slug, p]));

export function petTypeBySlug(slug: string) {
  return BY_SLUG.get(slug as PetTypeSlug) ?? null;
}
