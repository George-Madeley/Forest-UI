import { describe, expect, it } from "vitest";

import coordinateDMSFieldClasses, {
  coordinateDMSFieldName,
  getCoordinateDMSFieldUtilityClass,
} from "./coordinateDmsFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("coordinateDMSFieldClasses", () => {
  it("names the theme component", () => {
    expect(coordinateDMSFieldName).toBe("ForestCoordinateDMSField");
  });

  it("has a class for every slot and state", () => {
    expect(coordinateDMSFieldClasses).toEqual({
      root: "ForestCoordinateDMSField-root",
      input: "ForestCoordinateDMSField-input",
    });
  });

  it("builds the class for a slot", () => {
    expect(getCoordinateDMSFieldUtilityClass("root")).toBe(
      "ForestCoordinateDMSField-root"
    );
  });
});
