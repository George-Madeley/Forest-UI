import { describe, expect, it } from "vitest";

import awesomeIconClasses, {
  awesomeIconName,
  getAwesomeIconUtilityClass,
} from "./awesomeIconClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("awesomeIconClasses", () => {
  it("names the theme component", () => {
    expect(awesomeIconName).toBe("ForestAwesomeIcon");
  });

  it("has a class for every slot and state", () => {
    expect(awesomeIconClasses).toEqual({
      root: "ForestAwesomeIcon-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getAwesomeIconUtilityClass("root")).toBe("ForestAwesomeIcon-root");
  });
});
