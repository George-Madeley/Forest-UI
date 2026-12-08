import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, expectTypeOf, it } from "vitest";
import { z } from "zod";

import {
  jsonString,
  optionalWholeNumber,
  patterns,
  toInt32,
  toUint32,
  uint8ArraySchema,
  uniqueBy,
  zodMessage,
} from "./zod";

/**
 * Gets the first error message a schema gives for a value.
 *
 * @param schema - The schema.
 * @param value - The value to parse.
 * @returns The message, or `undefined` if the value is valid.
 */
const messageOf = (schema: z.ZodType, value: unknown) =>
  schema.safeParse(value).error?.issues[0]?.message;

describe("toUint32", () => {
  it.each([
    ["0", 0],
    ["42", 42],
    [" 7 ", 7],
    ["4294967295", 4294967295],
    [12, 12],
  ])("coerces %j to %d", (value, expected) => {
    expect(toUint32().parse(value)).toBe(expected);
  });

  it.each(["-1", "4294967296", "1.5", "abc"])("rejects %j", (value) => {
    expect(messageOf(toUint32(), value)).toBe(
      "Must be a whole number from 0 to 4294967295"
    );
  });

  it("uses the given message", () => {
    expect(messageOf(toUint32({ message: "Bad port" }), "-1")).toBe("Bad port");
  });

  it("types its input and output as numbers", () => {
    expectTypeOf<
      z.input<ReturnType<typeof toUint32>>
    >().toEqualTypeOf<number>();
    expectTypeOf<
      z.output<ReturnType<typeof toUint32>>
    >().toEqualTypeOf<number>();
  });
});

describe("toInt32", () => {
  it.each([
    ["-2147483648", -2147483648],
    ["2147483647", 2147483647],
    ["-5", -5],
  ])("coerces %j to %d", (value, expected) => {
    expect(toInt32().parse(value)).toBe(expected);
  });

  it.each(["-2147483649", "2147483648", "0.5", "x"])("rejects %j", (value) => {
    expect(messageOf(toInt32(), value)).toBe(
      "Must be a whole number from -2147483648 to 2147483647"
    );
  });

  it("uses the given message", () => {
    expect(messageOf(toInt32({ message: "Bad offset" }), "x")).toBe(
      "Bad offset"
    );
  });
});

describe("optionalWholeNumber", () => {
  /** The schema under test, up to 100. */
  const schema = optionalWholeNumber(100);

  it.each(["", null, undefined])("gives undefined for %j", (value) => {
    expect(schema.parse(value)).toBeUndefined();
  });

  it("coerces a whole number in range", () => {
    expect(schema.parse("100")).toBe(100);
    expect(schema.parse(0)).toBe(0);
  });

  it.each([
    ["abc", "Must be a number"],
    ["1.5", "Must be a whole number"],
    ["-1", "Must not be negative"],
    ["101", "Must be at most 100"],
  ])("rejects %j with %j", (value, message) => {
    expect(messageOf(schema, value)).toBe(message);
  });

  it("uses the given messages", () => {
    /** The schema with every message replaced. */
    const custom = optionalWholeNumber(10, {
      number: "n",
      whole: "w",
      negative: "neg",
      tooLarge: "big",
    });
    expect(messageOf(custom, "x")).toBe("n");
    expect(messageOf(custom, "1.5")).toBe("w");
    expect(messageOf(custom, "-1")).toBe("neg");
    expect(messageOf(custom, "11")).toBe("big");
  });
});

describe("uint8ArraySchema", () => {
  it("accepts a Uint8Array", () => {
    /** The bytes. */
    const bytes = new Uint8Array([1, 2]);
    expect(uint8ArraySchema.parse(bytes)).toBe(bytes);
    expectTypeOf(uint8ArraySchema.parse(bytes)).toEqualTypeOf<
      Uint8Array<ArrayBufferLike>
    >();
  });

  it.each([[[1, 2]], [new ArrayBuffer(2)], ["01"]])("rejects %j", (value) => {
    expect(messageOf(uint8ArraySchema, value)).toBe("Expected a Uint8Array");
  });
});

describe("jsonString", () => {
  it.each(['{"a":1}', "[1, 2]", "42", '"text"', "null"])(
    "accepts %j",
    (text) => {
      expect(jsonString().parse(text)).toBe(text);
    }
  );

  it.each(["{a:1}", "{", "undefined"])("rejects %j", (text) => {
    expect(messageOf(jsonString(), text)).toBe("Must be valid JSON");
  });

  it("accepts a blank string by default", () => {
    expect(jsonString().safeParse("  ").success).toBe(true);
  });

  it("rejects a blank string when it isn't allowed", () => {
    expect(
      messageOf(jsonString({ allowEmpty: false, message: "Required" }), "")
    ).toBe("Required");
  });
});

describe("uniqueBy", () => {
  /** Rows of a form keyed by `key`. */
  const rows = z
    .array(z.object({ key: z.string() }))
    .superRefine(uniqueBy("key"));

  it("accepts unique keys", () => {
    expect(rows.safeParse([{ key: "a" }, { key: "b" }]).success).toBe(true);
  });

  it("flags every duplicate on its key field, comparing trimmed keys", () => {
    /** The issues of an array with a duplicate. */
    const issues = rows.safeParse([{ key: "a" }, { key: "b" }, { key: " a " }])
      .error?.issues;
    expect(issues?.map((issue) => [issue.path, issue.message])).toEqual([
      [[0, "key"], "Must be unique"],
      [[2, "key"], "Must be unique"],
    ]);
  });

  it("ignores blank keys", () => {
    expect(rows.safeParse([{ key: "" }, { key: " " }]).success).toBe(true);
  });

  it("takes a function and a message, flagging the item", () => {
    /** Hosts that must be unique by address and port. */
    const hosts = z
      .array(z.object({ host: z.string(), port: z.number() }))
      .superRefine(
        uniqueBy((item) => `${item.host}:${item.port}`, {
          message: "Duplicate host",
        })
      );
    /** The issues of an array with a duplicate. */
    const issues = hosts.safeParse([
      { host: "a", port: 1 },
      { host: "a", port: 1 },
      { host: "a", port: 2 },
    ]).error?.issues;
    expect(issues?.map((issue) => [issue.path, issue.message])).toEqual([
      [[0], "Duplicate host"],
      [[1], "Duplicate host"],
    ]);
  });
});

describe("patterns", () => {
  it.each([
    ["hostPort", "localhost:8080", true],
    ["hostPort", "10.0.0.5:50051", true],
    ["hostPort", "localhost", false],
    ["hostPort", "http://host:80", false],
    ["hostPort", "host:123456", false],
    ["absolutePath", "/var/lib/app", true],
    ["absolutePath", "C:\\data", true],
    ["absolutePath", "c:/data", true],
    ["absolutePath", "\\\\server\\share", true],
    ["absolutePath", "data/app", false],
    ["hexColor", "#1e88e5", true],
    ["hexColor", "#1E88E5", true],
    ["hexColor", "1e88e5", false],
    ["hexColor", "#fff", false],
  ] as const)("%s %j is %s", (pattern, value, matches) => {
    expect(patterns[pattern].test(value)).toBe(matches);
  });
});

describe("zodMessage", () => {
  /** A message type, as ts-proto generates. */
  interface Device {
    /** The device's name. */
    name: string;
    /** Its port, if set. */
    port?: number;
  }

  it("builds an object schema from a shape covering every key", () => {
    /** The schema. */
    const schema = zodMessage<Device>()({
      name: z.string(),
      port: z.number().optional(),
    });
    expect(schema.parse({ name: "camera", port: 80 })).toEqual({
      name: "camera",
      port: 80,
    });
  });

  it("fails to compile when the shape misses a key", () => {
    // @ts-expect-error -- `port` is missing from the shape.
    zodMessage<Device>()({ name: z.string() });
  });
});

describe("barrels", () => {
  it.each(["../index.ts", "../../index.ts"])(
    "%s doesn't import zod, an optional peer",
    (path) => {
      expect(readFileSync(resolve(__dirname, path), "utf-8")).not.toMatch(
        /zod/
      );
    }
  );
});
