import { describe, expect, it } from "vitest";

import { FormFieldDefinitions, formFieldKey } from "./formFields";

/** A form's values. */
interface Settings {
  /** The device's name. */
  hostname: string;
  /** The Wi-Fi settings. */
  wifi?: {
    /** The network's name. */
    ssid: string;
  } | null;
  /** The users. */
  users: {
    /** The user's name. */
    name: string;
  }[];
  /** Tags, one field. */
  tags: string[];
  /** A position, one field. */
  position: {
    /** Latitude. */
    lat: number;
    /** Longitude. */
    lng: number;
  };
}

describe("FormFieldDefinitions", () => {
  it("asks for every field, with array items as *", () => {
    /** The definitions. */
    const fields: FormFieldDefinitions<Settings, "position"> = {
      hostname: { label: "Device name" },
      "wifi.ssid": { label: "Network name", route: "/wifi" },
      "users.*.name": { label: "User name" },
      tags: { label: "Tags" },
      position: { label: "Position" },
    };
    /** Definitions with a field the form doesn't have. */
    const unknown: FormFieldDefinitions<Settings, "position"> = {
      ...fields,
      // @ts-expect-error -- not a field of the form
      unknown: { label: "Unknown" },
    };
    /** Definitions missing every field but the hostname. */
    // @ts-expect-error -- missing every field but the hostname
    const missing: FormFieldDefinitions<Settings> = {
      hostname: { label: "Device name" },
    };

    expect(
      [fields, unknown, missing].map(({ hostname }) => hostname.label)
    ).toEqual(["Device name", "Device name", "Device name"]);
  });
});

describe("formFieldKey", () => {
  it("names each array index *", () => {
    expect(formFieldKey("users.0.name")).toBe("users.*.name");
    expect(formFieldKey("matrix.1.12")).toBe("matrix.*.*");
    expect(formFieldKey("wifi.ssid2")).toBe("wifi.ssid2");
  });
});
