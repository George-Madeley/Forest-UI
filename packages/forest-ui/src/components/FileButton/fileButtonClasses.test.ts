import { describe, expect, it } from "vitest";

import fileButtonClasses, {
  fileButtonName,
  getFileButtonUtilityClass,
} from "./fileButtonClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("fileButtonClasses", () => {
  it("names the theme component", () => {
    expect(fileButtonName).toBe("ForestFileButton");
  });

  it("has a class for every slot and state", () => {
    expect(fileButtonClasses).toEqual({
      root: "ForestFileButton-root",
      input: "ForestFileButton-input",
    });
  });

  it("builds the class for a slot", () => {
    expect(getFileButtonUtilityClass("root")).toBe("ForestFileButton-root");
  });
});
