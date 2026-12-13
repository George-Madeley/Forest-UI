import { FieldErrors } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { flattenFormErrors } from "./errors";

/** The form's values. */
interface Values {
  /** The device's name. */
  hostname: string;
  /** The Wi-Fi settings. */
  wifi: {
    /** The network's name. */
    ssid: string;
  };
  /** The firewall's rules. */
  rules: {
    /** The rule's port. */
    port: number;
  }[];
  /** The access PIN. */
  pin: string;
}

describe("flattenFormErrors", () => {
  it("lists nested and array errors by dotted name", () => {
    /** The form's errors. */
    const errors: FieldErrors<Values> = {
      hostname: { type: "required", message: "Enter a hostname" },
      wifi: { ssid: { type: "maxLength", message: "Too long" } },
      rules: [undefined, { port: { type: "min", message: "Too low" } }],
    };

    expect(flattenFormErrors(errors)).toEqual([
      { name: "hostname", type: "required", message: "Enter a hostname" },
      { name: "wifi.ssid", type: "maxLength", message: "Too long" },
      { name: "rules.1.port", type: "min", message: "Too low" },
    ]);
  });

  it("names a field array's own error after the array, and keeps root's", () => {
    /** The form's errors. */
    const errors: FieldErrors<Values> = {
      rules: { root: { type: "minLength", message: "Add a rule" } },
      root: { server: { type: "500", message: "The device didn't answer" } },
    };

    expect(flattenFormErrors(errors)).toEqual([
      { name: "rules", type: "minLength", message: "Add a rule" },
      { name: "root.server", type: "500", message: "The device didn't answer" },
    ]);
  });

  it("leaves out a message that isn't a string, and the ref and types", () => {
    /** The form's errors. */
    const errors: FieldErrors<Values> = {
      pin: {
        type: "validate",
        types: { validate: "Wrong", pattern: "Digits only" },
        ref: { name: "pin" },
      },
    };

    expect(flattenFormErrors(errors)).toEqual([
      { name: "pin", type: "validate", message: undefined },
    ]);
  });

  it("returns nothing for no errors", () => {
    expect(flattenFormErrors({})).toEqual([]);
  });
});
