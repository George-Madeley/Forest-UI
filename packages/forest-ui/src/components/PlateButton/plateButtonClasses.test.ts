import { describe, expect, it } from "vitest";

import plateButtonClasses, {
  getPlateButtonUtilityClass,
  plateButtonName,
} from "./plateButtonClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("plateButtonClasses", () => {
  it("names the theme component", () => {
    expect(plateButtonName).toBe("ForestPlateButton");
  });

  it("has a class for every slot and state", () => {
    expect(plateButtonClasses).toEqual({
      root: "ForestPlateButton-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getPlateButtonUtilityClass("root")).toBe("ForestPlateButton-root");
  });
});
