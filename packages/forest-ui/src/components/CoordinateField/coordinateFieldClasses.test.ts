import { describe, expect, it } from "vitest";

import coordinateFieldClasses, {
  coordinateFieldName,
  getCoordinateFieldUtilityClass,
} from "./coordinateFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("coordinateFieldClasses", () => {
  it("names the theme component", () => {
    expect(coordinateFieldName).toBe("ForestCoordinateField");
  });

  it("has a class for every slot and state", () => {
    expect(coordinateFieldClasses).toEqual({
      root: "ForestCoordinateField-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getCoordinateFieldUtilityClass("root")).toBe(
      "ForestCoordinateField-root"
    );
  });
});
