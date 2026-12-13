import { EnumLabelCollection } from "@forest/ui/modules/labels";
import { describe, expect, it } from "vitest";

import { enumOptions, isUnspecified } from "./options";

/** A protobuf-style enum's values. */
const Mode = { MODE_UNSPECIFIED: 0, MODE_AUTO: 1, MODE_MANUAL: 2 } as const;

/** The enum's labels. */
const labels = EnumLabelCollection.from([
  {
    key: "MODE_UNSPECIFIED",
    label: "Unspecified",
    value: Mode.MODE_UNSPECIFIED,
  },
  { key: "MODE_AUTO", label: "Auto", value: Mode.MODE_AUTO },
  { key: "MODE_MANUAL", label: "Manual", value: Mode.MODE_MANUAL },
]);

describe("isUnspecified", () => {
  it.each(["MODE_UNSPECIFIED", "Unspecified", "UNSPECIFIED"])(
    "is true for %s",
    (key) => {
      expect(isUnspecified({ key, label: "", value: 0 })).toBe(true);
    }
  );

  it("is false for other keys, even with the value 0", () => {
    expect(isUnspecified({ key: "OFF", label: "Off", value: 0 })).toBe(false);
  });
});

describe("enumOptions", () => {
  it("keeps every entry, UNSPECIFIED included", () => {
    expect(enumOptions(labels).map((detail) => detail.value)).toEqual([
      Mode.MODE_UNSPECIFIED,
      Mode.MODE_AUTO,
      Mode.MODE_MANUAL,
    ]);
  });

  it("keeps the entries filter returns true for", () => {
    expect(
      enumOptions(labels, {
        /** Leaves out the manual mode. */
        filter: (detail) => detail.value !== Mode.MODE_MANUAL,
      }).map((detail) => detail.value)
    ).toEqual([Mode.MODE_UNSPECIFIED, Mode.MODE_AUTO]);
  });
});
