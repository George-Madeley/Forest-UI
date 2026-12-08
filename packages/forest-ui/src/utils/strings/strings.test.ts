import { describe, expect, it } from "vitest";

import { formatMacAddress, formatSerial, toTitleCase } from "./strings";

describe("toTitleCase", () => {
  it("capitalises the first letter of every word", () => {
    expect(toTitleCase("hello big world")).toBe("Hello Big World");
  });

  it("leaves the rest of each word unchanged", () => {
    expect(toTitleCase("hELLO mcDonald")).toBe("HELLO McDonald");
  });

  it("keeps the whitespace between words", () => {
    expect(toTitleCase("  a\tb  ")).toBe("  A\tB  ");
  });
});

describe("formatSerial", () => {
  it("groups the characters in pairs separated by colons", () => {
    expect(formatSerial("ab12cd34")).toBe("AB:12:CD:34");
  });

  it("removes everything but letters and digits first", () => {
    expect(formatSerial("ab-12 cd_34.")).toBe("AB:12:CD:34");
  });

  it("leaves a shorter last group", () => {
    expect(formatSerial("abc")).toBe("AB:C");
  });

  it("uses the given group size and separator", () => {
    expect(formatSerial("abcd1234", { groupSize: 4, separator: "-" })).toBe(
      "ABCD-1234"
    );
  });

  it("cuts to the maximum length before grouping", () => {
    expect(formatSerial("abcdefgh", { maxLength: 5 })).toBe("AB:CD:E");
  });

  it("returns an empty string without letters or digits", () => {
    expect(formatSerial("--:")).toBe("");
  });

  it("rejects a group size below 1", () => {
    expect(() => formatSerial("abc", { groupSize: 0 })).toThrow(RangeError);
  });
});

describe("formatMacAddress", () => {
  it.each([
    ["aabbccddeeff", "AA:BB:CC:DD:EE:FF"],
    ["aa-bb-cc-dd-ee-ff", "AA:BB:CC:DD:EE:FF"],
    ["AaBb.CcDd.EeFf", "AA:BB:CC:DD:EE:FF"],
  ])("formats %s", (value, expected) => {
    expect(formatMacAddress(value)).toBe(expected);
  });

  it("drops characters that aren't hex digits", () => {
    expect(formatMacAddress("zz00:11:22:33:44:55")).toBe("00:11:22:33:44:55");
  });

  it("keeps only the first 12 hex digits", () => {
    expect(formatMacAddress("00112233445566")).toBe("00:11:22:33:44:55");
  });

  it("groups shorter values as far as they go", () => {
    expect(formatMacAddress("00112")).toBe("00:11:2");
  });

  it("uses the given separator", () => {
    expect(formatMacAddress("001122334455", "-")).toBe("00-11-22-33-44-55");
  });

  it("returns an empty string without hex digits", () => {
    expect(formatMacAddress("xyz")).toBe("");
  });
});
