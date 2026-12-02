import { describe, expect, it } from "vitest";

import accountClasses, {
  accountName,
  getAccountUtilityClass,
} from "./accountClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("accountClasses", () => {
  it("names the theme component", () => {
    expect(accountName).toBe("ForestAccount");
  });

  it("has a class for every slot and state", () => {
    expect(accountClasses).toEqual({
      root: "ForestAccount-root",
      signInButton: "ForestAccount-signInButton",
      avatarButton: "ForestAccount-avatarButton",
      avatar: "ForestAccount-avatar",
      popover: "ForestAccount-popover",
      preview: "ForestAccount-preview",
      name: "ForestAccount-name",
      email: "ForestAccount-email",
      menu: "ForestAccount-menu",
      footer: "ForestAccount-footer",
      signOutButton: "ForestAccount-signOutButton",
    });
  });

  it("builds the class for a slot", () => {
    expect(getAccountUtilityClass("root")).toBe("ForestAccount-root");
  });
});
