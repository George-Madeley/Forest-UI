import { describe, expect, it } from "vitest";

import fileDropZoneClasses, {
  fileDropZoneName,
  getFileDropZoneUtilityClass,
} from "./fileDropZoneClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("fileDropZoneClasses", () => {
  it("names the theme component", () => {
    expect(fileDropZoneName).toBe("ForestFileDropZone");
  });

  it("has a class for every slot and state", () => {
    expect(fileDropZoneClasses).toEqual({
      root: "ForestFileDropZone-root",
      tile: "ForestFileDropZone-tile",
      icon: "ForestFileDropZone-icon",
      label: "ForestFileDropZone-label",
      button: "ForestFileDropZone-button",
      overlay: "ForestFileDropZone-overlay",
      dragOver: "ForestFileDropZone-dragOver",
      disabled: "Mui-disabled",
    });
  });

  it("builds the class for a slot", () => {
    expect(getFileDropZoneUtilityClass("root")).toBe("ForestFileDropZone-root");
  });
});
