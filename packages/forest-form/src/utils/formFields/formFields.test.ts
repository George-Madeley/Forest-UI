import { describe, expect, it } from "vitest";

import { defineFormFields, formFieldKey } from "./formFields";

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

describe("defineFormFields", () => {
  it("asks for every field, with array items as *", () => {
    /** The definitions. */
    const fields = defineFormFields<Settings, "position">()({
      hostname: { label: "Device name" },
      "wifi.ssid": { label: "Network name", route: "/wifi" },
      "users.*.name": { label: "User name" },
      tags: { label: "Tags" },
      position: { label: "Position" },
    });

    expect(fields.hostname.label).toBe("Device name");
    defineFormFields<Settings, "position">()({
      hostname: { label: "Device name" },
      "wifi.ssid": { label: "Network name" },
      "users.*.name": { label: "User name" },
      tags: { label: "Tags" },
      position: { label: "Position" },
      // @ts-expect-error -- not a field of the form
      unknown: { label: "Unknown" },
    });
    // @ts-expect-error -- missing every field but the hostname
    defineFormFields<Settings>()({ hostname: { label: "Device name" } });
  });
});

describe("formFieldKey", () => {
  it("names each array index *", () => {
    expect(formFieldKey("users.0.name")).toBe("users.*.name");
    expect(formFieldKey("matrix.1.12")).toBe("matrix.*.*");
    expect(formFieldKey("wifi.ssid2")).toBe("wifi.ssid2");
  });
});
