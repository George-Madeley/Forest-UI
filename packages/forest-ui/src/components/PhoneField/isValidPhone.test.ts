import { describe, expect, it, vi } from "vitest";

import isValidPhone from "./isValidPhone";

describe("isValidPhone", () => {
  it.each([
    "+447700900123",
    "+44 7700 900123",
    "+1 (202) 555-0123",
    "+33612345678",
    "+353871234567",
  ])(
    "accepts %j, which has as many digits as its country's format",
    (phone) => {
      expect(isValidPhone(phone)).toBe(true);
    }
  );

  it.each([
    ["too short", "+44770090012"],
    ["too long", "+4477009001234"],
    ["without a +", "447700900123"],
    ["empty", ""],
    ["only a dial code", "+44"],
    ["an unknown dial code", "+999123456789"],
    ["longer than E.164 allows", "+4477009001234567"],
  ])("rejects a number %s", (_, phone) => {
    expect(isValidPhone(phone)).toBe(false);
  });

  it("only knows the given countries", () => {
    expect(
      isValidPhone("+447700900123", {
        countries: [["United States", "us", "1", "(...) ...-....", 0]],
      })
    ).toBe(false);
  });

  it("checks with validate instead of the length, given E.164 and the country", () => {
    /** Accepts any number. */
    const validate = vi.fn(() => true);

    expect(isValidPhone("+49 151 23456789", { validate })).toBe(true);
    expect(validate).toHaveBeenCalledWith(
      "+4915123456789",
      expect.objectContaining({ iso2: "de" })
    );
  });

  it("treats a number validate throws for as invalid", () => {
    expect(
      isValidPhone("+447700", {
        /**
         * Throws, as a parser does for a partial number.
         *
         * @returns Never.
         */
        validate: () => {
          throw new Error("Too short");
        },
      })
    ).toBe(false);
  });

  it("doesn't call validate for a number without a known dial code", () => {
    /** Never expected to run. */
    const validate = vi.fn(() => true);

    expect(isValidPhone("+999123", { validate })).toBe(false);
    expect(validate).not.toHaveBeenCalled();
  });
});
