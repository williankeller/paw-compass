// Pure pet-type constants (no server imports), safe to use in client
// components. Mirrors the seeded `pet_types` table. The DB query helpers live
// in lib/pets.ts.

export const PET_TYPES = [
  { slug: "dog", name: "Dogs", emoji: "\u{1F436}" },
  { slug: "cat", name: "Cats", emoji: "\u{1F431}" },
  { slug: "bird", name: "Birds", emoji: "\u{1F426}" },
  { slug: "fish", name: "Fish", emoji: "\u{1F420}" },
  { slug: "small", name: "Small Pets", emoji: "\u{1F439}" },
  { slug: "reptile", name: "Reptiles", emoji: "\u{1F422}" },
] as const;

export type PetTypeSlug = (typeof PET_TYPES)[number]["slug"];

const BY_SLUG = new Map(PET_TYPES.map((p) => [p.slug, p]));

export function petTypeBySlug(slug: string) {
  return BY_SLUG.get(slug as PetTypeSlug) ?? null;
}
