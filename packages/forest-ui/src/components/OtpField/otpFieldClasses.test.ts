import { describe, expect, it } from "vitest";

import otpFieldClasses, {
  getOtpFieldUtilityClass,
  otpFieldName,
} from "./otpFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("otpFieldClasses", () => {
  it("names the theme component", () => {
    expect(otpFieldName).toBe("ForestOtpField");
  });

  it("has a class for every slot and state", () => {
    expect(otpFieldClasses).toEqual({
      root: "ForestOtpField-root",
      input: "ForestOtpField-input",
    });
  });

  it("builds the class for a slot", () => {
    expect(getOtpFieldUtilityClass("input")).toBe("ForestOtpField-input");
  });
});
