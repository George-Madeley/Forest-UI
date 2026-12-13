import { describe, expect, it } from "vitest";

import {
  issueFieldName,
  StandardSchema,
  validateStandardSchema,
} from "./standardSchema";

/**
 * A schema that finds the given issues.
 *
 * @param issues - The issues.
 * @returns The schema.
 */
const schemaOf = (
  issues: { message: string; path?: (PropertyKey | { key: PropertyKey })[] }[]
): StandardSchema => ({
  "~standard": {
    version: 1,
    vendor: "test",
    /** Finds the issues, asynchronously. */
    validate: (value) =>
      Promise.resolve(issues.length ? { issues } : { value }),
  },
});

describe("issueFieldName", () => {
  it("joins the path's keys with dots", () => {
    expect(issueFieldName(["wifi", { key: "channels" }, 0])).toBe(
      "wifi.channels.0"
    );
    expect(issueFieldName(undefined)).toBe("");
  });
});

describe("validateStandardSchema", () => {
  it("gives the first message of each field", async () => {
    expect(
      await validateStandardSchema(
        schemaOf([
          { message: "Too high", path: ["channel"] },
          { message: "Odd", path: ["channel"] },
          { message: "Hidden", path: ["ssid"] },
        ]),
        {}
      )
    ).toEqual(
      new Map([
        ["channel", "Too high"],
        ["ssid", "Hidden"],
      ])
    );
    expect((await validateStandardSchema(schemaOf([]), {})).size).toBe(0);
  });
});
