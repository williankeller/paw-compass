"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/LocaleLink";
import { fmt } from "@/lib/i18n";
import { readPets, type PetProfile } from "@/lib/pet-profiles";
import { rich } from "@/lib/rich";
import { addWeeks, scheduleFor } from "@/lib/vaccines";
import { useI18n } from "./I18nProvider";

export default function VaccineTimeline() {
  const { locale, t } = useI18n();
  const v = t.vaccines;
  const date = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", year: "numeric" });
  const [pets, setPets] = useState<PetProfile[]>([]);
  const [species, setSpecies] = useState<"dog" | "cat">("dog");
  const [birthdate, setBirthdate] = useState("");

  // Prefill from the first saved dog or cat profile with a birthday.
  useEffect(() => {
    const saved = readPets().filter(
      (p) => (p.species === "dog" || p.species === "cat") && p.birthdate,
    );
    // localStorage is only available after mount (reading it during render breaks hydration).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPets(saved);
    if (saved[0]) {
      setSpecies(saved[0].species as "dog" | "cat");
      setBirthdate(saved[0].birthdate ?? "");
    }
  }, []);

  const timeline = useMemo(() => {
    const schedule = scheduleFor(species);
    if (!schedule || !birthdate) return null;
    const birth = new Date(`${birthdate}T00:00:00`);
    if (Number.isNaN(birth.getTime()) || birth > new Date()) return null;
    const today = new Date();
    return schedule.map((ev) => {
      const from = addWeeks(birth, ev.fromWeeks);
      const to = addWeeks(birth, ev.toWeeks);
      const status: "past" | "due" | "upcoming" =
        to < today ? "past" : from <= today ? "due" : "upcoming";
      return { ...ev, ...v.events[species][ev.id], from, to, status };
    });
  }, [species, birthdate, v]);

  return (
    <div className="tool-card">
      {pets.length > 0 && (
        <div className="mb-3">
          <span className="form-label fw-semibold d-block">{v.yourPets}</span>
          <div className="d-flex flex-wrap gap-2">
            {pets.map((p, i) => (
              <button
                key={i}
                type="button"
                className={`btn btn-sm ${p.birthdate === birthdate && p.species === species ? "btn-purple" : "btn-outline-purple"}`}
                onClick={() => {
                  setSpecies(p.species as "dog" | "cat");
                  setBirthdate(p.birthdate ?? "");
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6">
          <span className="form-label fw-semibold d-block">{v.species}</span>
          <div className="btn-group w-100" role="group" aria-label={v.species}>
            <input
              type="radio"
              className="btn-check"
              name="vax-species"
              id="vax-dog"
              checked={species === "dog"}
              onChange={() => setSpecies("dog")}
            />
            <label className="btn btn-outline-purple" htmlFor="vax-dog">
              <span aria-hidden="true">🐶</span> {t.petAge.dog}
            </label>
            <input
              type="radio"
              className="btn-check"
              name="vax-species"
              id="vax-cat"
              checked={species === "cat"}
              onChange={() => setSpecies("cat")}
            />
            <label className="btn btn-outline-purple" htmlFor="vax-cat">
              <span aria-hidden="true">🐱</span> {t.petAge.cat}
            </label>
          </div>
        </div>
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="vax-birthdate">
            {v.birthday}
          </label>
          <input
            id="vax-birthdate"
            type="date"
            className="form-control"
            value={birthdate}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setBirthdate(e.target.value)}
          />
        </div>
      </div>

      {!timeline ? (
        <p className="text-muted mb-0">
          {rich(v.empty, { link: <Link href="/my-pets">{v.emptyLink}</Link> })}
        </p>
      ) : (
        <ol className="vax-timeline">
          {timeline.map((ev) => (
            <li key={ev.id} className={`vax-event vax-event--${ev.status}`}>
              <div className="vax-event__marker" aria-hidden="true"></div>
              <div className="vax-event__body">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-1">
                  <strong>{ev.title}</strong>
                  <span className="vax-event__date">
                    {ev.fromWeeks === ev.toWeeks
                      ? fmt(v.from, { date: date.format(ev.from) })
                      : `${date.format(ev.from)} - ${date.format(ev.to)}`}
                    {ev.status === "past" && v.likelyDone}
                    {ev.status === "due" && v.dueNow}
                  </span>
                </div>
                <ul className="mb-0 mt-1">
                  {ev.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {"note" in ev && ev.note && <p className="text-muted small mb-0 mt-1">{ev.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
