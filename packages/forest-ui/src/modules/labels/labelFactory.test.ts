import { describe, expect, it } from "vitest";

import createLabelFactory from "./labelFactory";

describe("toLabel", () => {
  /** Factory without configuration. */
  const { toLabel } = createLabelFactory();

  it.each([
    ["camelCase", "Camel Case"],
    ["PascalCase", "Pascal Case"],
    ["snake_case_value", "Snake Case Value"],
    ["kebab-case-value", "Kebab Case Value"],
    ["__leading", "Leading"],
    ["HTTPServer", "Http Server"],
    ["value2Max", "Value 2 Max"],
  ])("turns %j into %j", (value, label) => {
    expect(toLabel(value)).toEqual({ label, unit: "" });
  });

  it("removes strings and patterns before formatting", () => {
    expect(toLabel("STATUS_ACTIVE", { remove: ["STATUS_"] }).label).toBe(
      "Active"
    );
    expect(toLabel("prefixValue", { remove: [/^prefix/] }).label).toBe("Value");
  });

  it("joins words found at case boundaries with the separator", () => {
    expect(toLabel("camelCase", { separator: "-" }).label).toBe("Camel Case");
  });

  it("applies string and function replacements after title casing", () => {
    expect(
      toLabel("httpServer", {
        replacements: [
          { search: "Http", replacement: "HTTP" },
          {
            search: /server/i,
            /**
             * Upper-cases the matched text.
             *
             * @param match - The matched text.
             * @returns The upper-cased text.
             */
            replacement: (match) => match.toUpperCase(),
          },
        ],
      }).label
    ).toBe("HTTP SERVER");
  });

  it("returns a frozen result", () => {
    expect(Object.isFrozen(toLabel("value"))).toBe(true);
  });
});

describe("units", () => {
  /** Factory that recognises kilometres per hour. */
  const factory = createLabelFactory({ units: { kmh: "km/h" } });

  it("extracts a known unit from the last word, ignoring case", () => {
    expect(factory.toLabel("maxSpeedKmh")).toEqual({
      label: "Max Speed",
      unit: "km/h",
    });
    expect(factory.toLabel("MAX_SPEED_KMH").unit).toBe("km/h");
  });

  it("only looks at the last word", () => {
    expect(factory.toLabel("kmhLimit")).toEqual({
      label: "Kmh Limit",
      unit: "",
    });
  });

  it("adds per-call units to the factory's units", () => {
    expect(
      factory.toLabel("durationMs", { additionalUnits: { ms: "ms" } })
    ).toEqual({ label: "Duration", unit: "ms" });
    expect(factory.toLabel("durationMs").unit).toBe("");
  });

  it("ignores names inherited from Object.prototype", () => {
    expect(factory.toLabel("valueConstructor").unit).toBe("");
  });
});

describe("factory configuration", () => {
  it("applies the factory's replacements before per-call ones", () => {
    /** Factory that upper-cases "Api". */
    const factory = createLabelFactory({
      replacements: [{ search: "Api", replacement: "API" }],
    });

    expect(factory.toLabel("apiKey").label).toBe("API Key");
    expect(
      factory.toLabel("apiKey", {
        replacements: [{ search: "API", replacement: "Api" }],
      }).label
    ).toBe("Api Key");
  });

  it("is not affected by later changes to its options", () => {
    /** Options mutated after the factory is created. */
    const options = { units: { kmh: "km/h" } as Record<string, string> };
    /** Factory created from the options. */
    const factory = createLabelFactory(options);

    options.units.kmh = "changed";

    expect(factory.toLabel("speedKmh").unit).toBe("km/h");
  });

  it("is frozen", () => {
    expect(Object.isFrozen(createLabelFactory())).toBe(true);
  });
});

/** A string-valued enum. */
enum Status {
  Active = "ACTIVE",
  InActive = "INACTIVE",
  MaxSpeedKmh = "MAX_SPEED",
}

describe("getEnumLabel", () => {
  /** Factory that recognises kilometres per hour. */
  const factory = createLabelFactory({ units: { kmh: "km/h" } });

  it("labels each member from its key, indexed by value", () => {
    /** Labels of the Status enum. */
    const labels = factory.getEnumLabel(Status);

    expect(labels.size).toBe(3);
    expect(labels[Status.InActive]).toEqual({
      key: "InActive",
      value: "INACTIVE",
      label: "In Active",
    });
  });

  it("appends an extracted unit to the label", () => {
    expect(factory.getEnumLabel(Status)[Status.MaxSpeedKmh].label).toBe(
      "Max Speed km/h"
    );
  });

  it("uses overwrites instead of generated labels", () => {
    expect(
      factory.getEnumLabel(Status, {
        overwrites: { [Status.InActive]: "Disabled" },
      })[Status.InActive].label
    ).toBe("Disabled");
  });

  it("labels plain objects with numeric values", () => {
    /** Labels of an enum-like object. */
    const labels = factory.getEnumLabel({ LowPower: 1, HighPower: 2 });

    expect(labels[2].label).toBe("High Power");
  });
});

/** A numeric enum, which TypeScript compiles with reverse mappings. */
enum Level {
  Low,
  High,
}

describe("getEnumLabel with a numeric enum", () => {
  /** Labels of the Level enum. */
  const labels = createLabelFactory().getEnumLabel(Level);

  it("skips the reverse mappings", () => {
    expect(labels.size).toBe(2);
    expect(labels.map((details) => details.key)).toEqual(["Low", "High"]);
  });

  it("indexes the members by value", () => {
    expect(labels[Level.High]).toEqual({
      key: "High",
      value: 1,
      label: "High",
    });
  });
});

describe("getEnumLabelsByGroup", () => {
  /** The grouping values. */
  const Group = { Enabled: "on", Disabled: "off" } as const;

  it("returns the details of the members mapped to a group, in map order", () => {
    /** Which group each Status value belongs to. */
    const map = new Map<Status, (typeof Group)[keyof typeof Group]>([
      [Status.MaxSpeedKmh, Group.Enabled],
      [Status.InActive, Group.Disabled],
      [Status.Active, Group.Enabled],
    ]);

    expect(
      createLabelFactory()
        .getEnumLabelsByGroup(Status, Group.Enabled, map)
        .map(({ key }) => key)
    ).toEqual(["MaxSpeedKmh", "Active"]);
  });
});
