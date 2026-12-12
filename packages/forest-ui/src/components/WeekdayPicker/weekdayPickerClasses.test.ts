import { describe, expect, it } from "vitest";

import weekdayPickerClasses, {
  getWeekdayPickerUtilityClass,
  weekdayPickerName,
} from "./weekdayPickerClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("weekdayPickerClasses", () => {
  it("names the theme component", () => {
    expect(weekdayPickerName).toBe("ForestWeekdayPicker");
  });

  it("has a class for every slot and state", () => {
    expect(weekdayPickerClasses).toEqual({
      root: "ForestWeekdayPicker-root",
      buttons: "ForestWeekdayPicker-buttons",
      circles: "ForestWeekdayPicker-circles",
      checkboxes: "ForestWeekdayPicker-checkboxes",
      day: "ForestWeekdayPicker-day",
      circle: "ForestWeekdayPicker-circle",
      label: "ForestWeekdayPicker-label",
    });
  });

  it("builds the class for a slot", () => {
    expect(getWeekdayPickerUtilityClass("day")).toBe("ForestWeekdayPicker-day");
  });
});
