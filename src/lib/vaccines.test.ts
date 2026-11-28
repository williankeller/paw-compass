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
