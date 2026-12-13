import { describe, expect, it } from "vitest";

import notiProviderClasses, {
  getNotiProviderUtilityClass,
  notiProviderName,
} from "./notiProviderClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("notiProviderClasses", () => {
  it("names the theme component", () => {
    expect(notiProviderName).toBe("ForestNotiProvider");
  });

  it("has a class for every slot", () => {
    expect(notiProviderClasses).toEqual({
      container: "ForestNotiProvider-container",
      snack: "ForestNotiProvider-snack",
    });
  });

  it("builds the class for a slot", () => {
    expect(getNotiProviderUtilityClass("container")).toBe(
      "ForestNotiProvider-container"
    );
  });
});
