import { describe, expect, it } from "vitest";

import passwordFieldClasses, {
  getPasswordFieldUtilityClass,
  passwordFieldName,
} from "./passwordFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("passwordFieldClasses", () => {
  it("names the theme component", () => {
    expect(passwordFieldName).toBe("ForestPasswordField");
  });

  it("has a class for every slot and state", () => {
    expect(passwordFieldClasses).toEqual({
      root: "ForestPasswordField-root",
      input: "ForestPasswordField-input",
      strength: "ForestPasswordField-strength",
      segment: "ForestPasswordField-segment",
      helperText: "ForestPasswordField-helperText",
      colorError: "ForestPasswordField-colorError",
      colorError_: "ForestPasswordField-colorError_",
      colorWarning: "ForestPasswordField-colorWarning",
      colorSuccess: "ForestPasswordField-colorSuccess",
      colorSuccess_: "ForestPasswordField-colorSuccess_",
      disabled: "Mui-disabled",
    });
  });

  it("builds the class for a slot", () => {
    expect(getPasswordFieldUtilityClass("root")).toBe(
      "ForestPasswordField-root"
    );
  });

  it("uses MUI's global class for the disabled state", () => {
    expect(getPasswordFieldUtilityClass("disabled")).toBe("Mui-disabled");
  });
});
