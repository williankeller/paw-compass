// Local-first pet profiles. Stored in localStorage under the same
// "pawcompass:pets" key the save-pet modal and search personalization already
// use, so older entries ({ name, species }) remain valid: new fields are
// optional. No accounts, no server storage: profiles belong to the browser.

export type PetProfile = {
  name: string;
  species: string;
  /** ISO date (YYYY-MM-DD). Optional: older saves don't have it. */
  birthdate?: string;
  /** Dog size class for age conversion. Optional. */
  size?: "small" | "medium" | "large" | "giant";
};

export const PETS_KEY = "pawcompass:pets";

export function readPets(): PetProfile[] {
  try {
    const raw = JSON.parse(localStorage.getItem(PETS_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (p): p is PetProfile =>
        p && typeof p === "object" && typeof (p as PetProfile).species === "string",
    );
  } catch {
    return [];
  }
}

export function writePets(pets: PetProfile[]): boolean {
  try {
    localStorage.setItem(PETS_KEY, JSON.stringify(pets));
    return true;
  } catch {
    return false;
  }
}
