import { describe, expect, it } from "vitest";
import { CAT_SCHEDULE, DOG_SCHEDULE, addWeeks, scheduleFor } from "./vaccines";

describe.each([
  ["dog", DOG_SCHEDULE],
  ["cat", CAT_SCHEDULE],
])("%s schedule", (species, schedule) => {
  it("is returned by scheduleFor", () => {
    expect(scheduleFor(species)).toBe(schedule);
  });

  it("has valid, chronological windows", () => {
    for (const event of schedule) {
      expect(event.fromWeeks).toBeLessThanOrEqual(event.toWeeks);
      expect(event.items.length).toBeGreaterThan(0);
    }
    const starts = schedule.map((e) => e.fromWeeks);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it("includes rabies", () => {
    expect(schedule.some((e) => e.items.some((i) => i.startsWith("Rabies")))).toBe(true);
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
