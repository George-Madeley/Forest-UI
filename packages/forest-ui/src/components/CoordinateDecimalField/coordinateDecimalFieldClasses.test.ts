import { describe, expect, it } from "vitest";

import coordinateDecimalFieldClasses, {
  coordinateDecimalFieldName,
  getCoordinateDecimalFieldUtilityClass,
} from "./coordinateDecimalFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("coordinateDecimalFieldClasses", () => {
  it("names the theme component", () => {
    expect(coordinateDecimalFieldName).toBe("ForestCoordinateDecimalField");
  });

  it("has a class for every slot and state", () => {
    expect(coordinateDecimalFieldClasses).toEqual({
      root: "ForestCoordinateDecimalField-root",
      input: "ForestCoordinateDecimalField-input",
    });
  });

  it("builds the class for a slot", () => {
    expect(getCoordinateDecimalFieldUtilityClass("root")).toBe(
      "ForestCoordinateDecimalField-root"
    );
  });
});
