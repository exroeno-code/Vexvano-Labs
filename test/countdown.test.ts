import { describe, expect, it } from "vitest";
import { getCountdownParts, LAUNCH_TIME } from "@/lib/countdown";

describe("launch countdown", () => {
  it("counts down with the right number of days, hours, minutes, and seconds", () => {
    const now = Date.UTC(2026, 0, 1, 0, 0, 0);
    const target = Date.UTC(2026, 0, 2, 1, 1, 1);
    expect(getCountdownParts(target, now)).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
  });

  it("clamps all units to zero once launch time has passed", () => {
    expect(getCountdownParts(100, 101)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });

  it("targets 9:00 a.m. in Nairobi on 28 December 2026", () => {
    expect(LAUNCH_TIME.toISOString()).toBe("2026-12-28T06:00:00.000Z");
  });
});
