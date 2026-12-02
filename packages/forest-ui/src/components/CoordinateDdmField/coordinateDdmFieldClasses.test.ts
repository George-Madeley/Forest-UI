import { describe, expect, it } from "vitest";

import coordinateDDMFieldClasses, {
  coordinateDDMFieldName,
  getCoordinateDDMFieldUtilityClass,
} from "./coordinateDdmFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("coordinateDDMFieldClasses", () => {
  it("names the theme component", () => {
    expect(coordinateDDMFieldName).toBe("ForestCoordinateDDMField");
  });

  it("has a class for every slot and state", () => {
    expect(coordinateDDMFieldClasses).toEqual({
      root: "ForestCoordinateDDMField-root",
      input: "ForestCoordinateDDMField-input",
    });
  });

  it("builds the class for a slot", () => {
    expect(getCoordinateDDMFieldUtilityClass("root")).toBe(
      "ForestCoordinateDDMField-root"
    );
  });
});
