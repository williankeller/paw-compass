"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { readPets, type PetProfile } from "@/lib/pet-profiles";
import { addWeeks, scheduleFor } from "@/lib/vaccines";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function VaccineTimeline() {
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
      return { ...ev, from, to, status };
    });
  }, [species, birthdate]);

  return (
    <div className="tool-card">
      {pets.length > 0 && (
        <div className="mb-3">
          <span className="form-label fw-semibold d-block">Your pets</span>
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
          <span className="form-label fw-semibold d-block">Species</span>
          <div className="btn-group w-100" role="group" aria-label="Species">
            <input
              type="radio"
              className="btn-check"
              name="vax-species"
              id="vax-dog"
              checked={species === "dog"}
              onChange={() => setSpecies("dog")}
            />
            <label className="btn btn-outline-purple" htmlFor="vax-dog">
              <span aria-hidden="true">🐶</span> Dog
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
              <span aria-hidden="true">🐱</span> Cat
            </label>
          </div>
        </div>
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="vax-birthdate">
            Birthday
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
          Enter a birthday to see the personalized schedule, or{" "}
          <Link href="/my-pets">save a pet</Link> and it fills in automatically.
        </p>
      ) : (
        <ol className="vax-timeline">
          {timeline.map((ev) => (
            <li key={ev.title} className={`vax-event vax-event--${ev.status}`}>
              <div className="vax-event__marker" aria-hidden="true"></div>
              <div className="vax-event__body">
                <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-1">
                  <strong>{ev.title}</strong>
                  <span className="vax-event__date">
                    {ev.fromWeeks === ev.toWeeks
                      ? `from ${fmt.format(ev.from)}`
                      : `${fmt.format(ev.from)} - ${fmt.format(ev.to)}`}
                    {ev.status === "past" && " · likely done"}
                    {ev.status === "due" && " · due now"}
                  </span>
                </div>
                <ul className="mb-0 mt-1">
                  {ev.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {ev.note && <p className="text-muted small mb-0 mt-1">{ev.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
