import { describe, expect, it } from "vitest";

import authGuardClasses, {
  authGuardName,
  getAuthGuardUtilityClass,
} from "./authGuardClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("authGuardClasses", () => {
  it("names the theme component", () => {
    expect(authGuardName).toBe("ForestAuthGuard");
  });

  it("has a class for every slot", () => {
    expect(authGuardClasses).toEqual({
      fallback: "ForestAuthGuard-fallback",
      progress: "ForestAuthGuard-progress",
    });
  });

  it("builds the class for a slot", () => {
    expect(getAuthGuardUtilityClass("fallback")).toBe(
      "ForestAuthGuard-fallback"
    );
  });
});
