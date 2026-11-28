"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LocaleLink";
import { fmt } from "@/lib/i18n";
import {
  type DogSize,
  DOG_SIZES,
  ageYearsFromBirthdate,
  catLifeStage,
  catToHumanYears,
  dogLifeStage,
  dogToHumanYears,
  formatPetAge,
} from "@/lib/pet-age";
import { type PetProfile, readPets, writePets } from "@/lib/pet-profiles";
import { PET_TYPES, petTypeBySlug } from "@/lib/pet-types";
import { rich } from "@/lib/rich";
import { useI18n } from "./I18nProvider";

const EMPTY: PetProfile = { name: "", species: "dog" };

export default function MyPets() {
  const { t } = useI18n();
  const m = t.myPets;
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
      name: draft.name.trim() || m.defaultName,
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
            <p className="fw-semibold mb-1">{m.emptyTitle}</p>
            <p className="text-muted mb-0">{m.emptyText}</p>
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
                  stage = t.petAge.stages[dogLifeStage(age, (p.size as DogSize) ?? "medium")];
                } else if (p.species === "cat") {
                  human = catToHumanYears(age);
                  stage = t.petAge.stages[catLifeStage(age)];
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
                      {type ? m.types[type.slug] : p.species}
                      {age != null && (
                        <> · {fmt(m.old, { age: formatPetAge(age, t.petAge.age) })}</>
                      )}
                      {human != null && stage && (
                        <> · {fmt(m.human, { n: Math.round(human), stage: stage.toLowerCase() })}</>
                      )}
                    </span>
                  </div>
                  <div className="pet-profile-card__actions">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-purple"
                      onClick={() => startEdit(i)}
                    >
                      {m.edit}
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => remove(i)}
                    >
                      {m.remove}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <p className="text-muted small mt-3 mb-0">
          {rich(m.toolsHint, {
            vaccines: <Link href="/tools/vaccine-timeline">{m.vaccinesLink}</Link>,
          })}
        </p>
      </div>

      <div className="col-12 col-lg-5">
        <form className="pet-form" onSubmit={submit}>
          <h2 className="h5 mb-3">
            {editing !== null ? fmt(m.editTitle, { name: pets[editing]?.name ?? "" }) : m.addTitle}
          </h2>
          <div className="mb-2">
            <label className="form-label" htmlFor="pet-name">
              {m.name}
            </label>
            <input
              id="pet-name"
              className="form-control"
              value={draft.name}
              placeholder={m.namePlaceholder}
              autoComplete="off"
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </div>
          <div className="mb-2">
            <label className="form-label" htmlFor="pet-species">
              {m.type}
            </label>
            <select
              id="pet-species"
              className="form-select"
              value={draft.species}
              onChange={(e) => setDraft({ ...draft, species: e.target.value })}
            >
              {PET_TYPES.map((pt) => (
                <option key={pt.slug} value={pt.slug}>
                  {pt.emoji} {m.types[pt.slug]}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-2">
            <label className="form-label" htmlFor="pet-birthdate">
              {m.birthday} <span className="text-muted">{m.birthdayHint}</span>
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
                {m.size}
              </label>
              <select
                id="pet-size"
                className="form-select"
                value={draft.size ?? "medium"}
                onChange={(e) => setDraft({ ...draft, size: e.target.value as DogSize })}
              >
                {DOG_SIZES.map((s) => (
                  <option key={s} value={s}>
                    {t.petAge.sizes[s].label} ({t.petAge.sizes[s].hint})
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="d-flex gap-2 mt-3">
            <button type="submit" className="btn btn-purple">
              {editing !== null ? m.save : m.add}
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
                {m.cancel}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
