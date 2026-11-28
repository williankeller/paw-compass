"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  type DogSize,
  DOG_SIZES,
  LIFE_STAGE_LABEL,
  ageYearsFromBirthdate,
  catLifeStage,
  catToHumanYears,
  dogLifeStage,
  dogToHumanYears,
  formatPetAge,
} from "@/lib/pet-age";
import { type PetProfile, readPets, writePets } from "@/lib/pet-profiles";
import { PET_TYPES, petTypeBySlug } from "@/lib/pet-types";

const EMPTY: PetProfile = { name: "", species: "dog" };

export default function MyPets() {
  const [pets, setPets] = useState<PetProfile[] | null>(null);
  const [draft, setDraft] = useState<PetProfile>(EMPTY);
  const [editing, setEditing] = useState<number | null>(null);

  useEffect(() => {
    // localStorage is only available after mount (reading it during render breaks hydration).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPets(readPets());
  }, []);

  if (pets === null) return null;

  function save(list: PetProfile[]) {
    setPets(list);
    writePets(list);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pets === null) return;
    const clean: PetProfile = {
      name: draft.name.trim() || "My pet",
      species: draft.species,
      ...(draft.birthdate ? { birthdate: draft.birthdate } : {}),
      ...(draft.species === "dog" && draft.size ? { size: draft.size } : {}),
    };
    const next = [...pets];
    if (editing !== null) next[editing] = clean;
    else next.push(clean);
    save(next);
    setDraft(EMPTY);
    setEditing(null);
  }

  function startEdit(i: number) {
    setEditing(i);
    setDraft({ ...EMPTY, ...pets![i] });
  }

  function remove(i: number) {
    save(pets!.filter((_, idx) => idx !== i));
    if (editing === i) {
      setEditing(null);
      setDraft(EMPTY);
    }
  }

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-7">
        {pets.length === 0 ? (
          <div className="pets-empty">
            <p className="fw-semibold mb-1">No pets saved yet.</p>
            <p className="text-muted mb-0">
              Add your companion and we will show their age, life stage, and tailor place searches
              to them. Profiles are stored only in this browser.
            </p>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {pets.map((p, i) => {
              const type = petTypeBySlug(p.species);
              const age = p.birthdate ? ageYearsFromBirthdate(p.birthdate) : null;
              let human: number | null = null;
              let stage: string | null = null;
              if (age != null) {
                if (p.species === "dog") {
                  human = dogToHumanYears(age, (p.size as DogSize) ?? "medium");
                  stage = LIFE_STAGE_LABEL[dogLifeStage(age, (p.size as DogSize) ?? "medium")];
                } else if (p.species === "cat") {
                  human = catToHumanYears(age);
                  stage = LIFE_STAGE_LABEL[catLifeStage(age)];
                }
              }
              return (
                <div className="pet-profile-card" key={i}>
                  <span className="pet-profile-card__emoji" aria-hidden="true">
                    {type?.emoji ?? "🐾"}
                  </span>
                  <div className="pet-profile-card__body">
                    <strong>{p.name}</strong>
                    <span className="text-muted d-block small">
                      {type?.name ?? p.species}
                      {age != null && <> · {formatPetAge(age)} old</>}
                      {human != null && stage && (
                        <>
                          {" "}
                          · about {Math.round(human)} in human years ({stage.toLowerCase()})
                        </>
                      )}
                    </span>
                  </div>
                  <div className="pet-profile-card__actions">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-purple"
                      onClick={() => startEdit(i)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => remove(i)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <p className="text-muted small mt-3 mb-0">
          Looking for places that welcome them?{" "}
          <Link href="/pet-places">Browse pet-friendly places</Link>: your first saved pet already
          personalizes search results.
        </p>
      </div>

      <div className="col-12 col-lg-5">
        <form className="pet-form" onSubmit={submit}>
          <h2 className="h5 mb-3">
            {editing !== null ? `Edit ${pets[editing]?.name}` : "Add a pet"}
          </h2>
          <div className="mb-2">
            <label className="form-label" htmlFor="pet-name">
              Name
            </label>
            <input
              id="pet-name"
              className="form-control"
              value={draft.name}
              placeholder="Buddy"
              autoComplete="off"
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </div>
          <div className="mb-2">
            <label className="form-label" htmlFor="pet-species">
              Type
            </label>
            <select
              id="pet-species"
              className="form-select"
              value={draft.species}
              onChange={(e) => setDraft({ ...draft, species: e.target.value })}
            >
              {PET_TYPES.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.emoji} {t.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-2">
            <label className="form-label" htmlFor="pet-birthdate">
              Birthday <span className="text-muted">(optional, for age tracking)</span>
            </label>
            <input
              id="pet-birthdate"
              type="date"
              className="form-control"
              value={draft.birthdate ?? ""}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setDraft({ ...draft, birthdate: e.target.value || undefined })}
            />
          </div>
          {draft.species === "dog" && (
            <div className="mb-3">
              <label className="form-label" htmlFor="pet-size">
                Size
              </label>
              <select
                id="pet-size"
                className="form-select"
                value={draft.size ?? "medium"}
                onChange={(e) => setDraft({ ...draft, size: e.target.value as DogSize })}
              >
                {DOG_SIZES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.label} ({s.hint})
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="d-flex gap-2 mt-3">
            <button type="submit" className="btn btn-purple">
              {editing !== null ? "Save changes" : "Add pet"}
            </button>
            {editing !== null && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setEditing(null);
                  setDraft(EMPTY);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
