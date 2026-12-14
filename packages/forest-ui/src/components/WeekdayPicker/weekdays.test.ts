import { describe, expect, it } from "vitest";

import { maskToWeekdays, Weekday, weekdays, weekdaysToMask } from "./weekdays";

describe("weekdaysToMask", () => {
  it("gives each day its bit, from Monday as 1 to Sunday as 64", () => {
    expect(weekdays.map((day) => weekdaysToMask([day]))).toEqual([
      1, 2, 4, 8, 16, 32, 64,
    ]);
  });

  it("combines days in any order and counts repeats once", () => {
    expect(weekdaysToMask(["friday", "monday", "monday"])).toBe(17);
  });

  it("skips a day it doesn't know", () => {
    /** Days from untyped input, with one misspelt. */
    const days: Weekday[] = JSON.parse('["monday", "fryday"]');

    expect(weekdaysToMask(days)).toBe(1);
  });

  it("gives 0 for no days and 127 for every day", () => {
    expect(weekdaysToMask([])).toBe(0);
    expect(weekdaysToMask(weekdays)).toBe(127);
  });
});

describe("maskToWeekdays", () => {
  it("returns the days set, in order from Monday", () => {
    expect(maskToWeekdays(64 | 16 | 1)).toEqual(["monday", "friday", "sunday"]);
  });

  it("returns no days for 0 and every day for 127", () => {
    expect(maskToWeekdays(0)).toEqual([]);
    expect(maskToWeekdays(127)).toEqual([...weekdays]);
  });

  it("ignores bits above Sunday's", () => {
    expect(maskToWeekdays(128 | 2)).toEqual(["tuesday"]);
  });

  it("round-trips with weekdaysToMask", () => {
    /** Every mask from no days to every day. */
    const masks = Array.from({ length: 128 }, (_, mask) => mask);
    expect(masks.map((mask) => weekdaysToMask(maskToWeekdays(mask)))).toEqual(
      masks
    );
  });
});
