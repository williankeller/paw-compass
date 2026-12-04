import { describe, expect, it } from "vitest";
import en from "../../content/ui/en.json";
import ptBR from "../../content/ui/pt-BR.json";
import { CAT_SCHEDULE, DOG_SCHEDULE, addWeeks, scheduleFor } from "./vaccines";

describe.each([
  ["dog", DOG_SCHEDULE],
  ["cat", CAT_SCHEDULE],
])("%s schedule", (species, schedule) => {
  it("is returned by scheduleFor", () => {
    expect(scheduleFor(species)).toBe(schedule);
  });

  it("has valid, chronological windows", () => {
    for (const event of schedule) expect(event.fromWeeks).toBeLessThanOrEqual(event.toWeeks);
    const starts = schedule.map((e) => e.fromWeeks);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it.each([
    ["en", en],
    ["pt-BR", ptBR],
  ])("has text for every event in %s, including rabies", (_, messages) => {
    const events = messages.vaccines.events[species as "dog" | "cat"];
    for (const event of schedule) expect(events[event.id].items.length).toBeGreaterThan(0);
    const items = Object.values(events).flatMap((e) => e.items);
    expect(items.some((i) => /^(Rabies|Raiva)/.test(i))).toBe(true);
  });

  it("ends the kitten or puppy series at 16 weeks or older", () => {
    const third = schedule.find((e) => e.id === "third")!;
    expect(third.fromWeeks).toBeGreaterThanOrEqual(16);
  });

  it("boosts at or after 26 weeks, then waits at least 3 years for adult core boosters", () => {
    const sixMonth = schedule.find((e) => e.id === "sixMonth")!;
    const adult = schedule.find((e) => e.id === "adult")!;
    expect(sixMonth.fromWeeks).toBeGreaterThanOrEqual(26);
    expect(adult.fromWeeks - sixMonth.toWeeks).toBeGreaterThanOrEqual(156);
  });
});

describe.each([
  ["en", en],
  ["pt-BR", ptBR],
])("FeLV text in %s", (_, messages) => {
  const cat = messages.vaccines.events.cat;

  it("revaccinates every kitten at one year, then only at-risk adults", () => {
    expect(cat.year.items.some((i) => i.startsWith("FeLV"))).toBe(true);
    expect(cat.adult.items.some((i) => i.startsWith("FeLV"))).toBe(true);
  });
});

describe("scheduleFor", () => {
  it("returns null for species without a schedule", () => {
    expect(scheduleFor("rabbit")).toBeNull();
  });
});

describe("addWeeks", () => {
  it("adds whole weeks without mutating the input", () => {
    const start = new Date(2026, 0, 1);
    const result = addWeeks(start, 2);
    expect(result.getDate()).toBe(15);
    expect(start.getDate()).toBe(1);
  });
});
