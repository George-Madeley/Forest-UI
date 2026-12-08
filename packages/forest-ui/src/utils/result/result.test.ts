import { describe, expect, expectTypeOf, it } from "vitest";

import { attempt, Err, err, isErr, isOk, Ok, ok, Result } from "./result";

describe("ok", () => {
  it("wraps a value", () => {
    expect(ok(42)).toEqual({ ok: true, value: 42 });
  });
});

describe("err", () => {
  it("wraps an error", () => {
    /** The error to wrap. */
    const error = new Error("failed");
    expect(err(error)).toEqual({ ok: false, error });
  });
});

describe("isOk and isErr", () => {
  /** A successful result typed as either outcome. */
  const success: Result<number, string> = ok(1);
  /** A failed result typed as either outcome. */
  const failure: Result<number, string> = err("failed");

  it("tell the outcomes apart", () => {
    expect(isOk(success)).toBe(true);
    expect(isErr(success)).toBe(false);
    expect(isOk(failure)).toBe(false);
    expect(isErr(failure)).toBe(true);
  });

  it("narrow the type", () => {
    if (isOk(success)) expectTypeOf(success).toEqualTypeOf<Ok<number>>();
    if (isErr(failure)) expectTypeOf(failure).toEqualTypeOf<Err<string>>();
  });

  it("narrow on the ok property too", () => {
    if (success.ok) expectTypeOf(success.value).toEqualTypeOf<number>();
    if (!failure.ok) expectTypeOf(failure.error).toEqualTypeOf<string>();
  });
});

describe("attempt", () => {
  it("captures a returned value", async () => {
    await expect(attempt(() => 1)).resolves.toEqual({ ok: true, value: 1 });
  });

  it("captures a resolved value", async () => {
    /** The captured result. */
    const result = await attempt(async () => "done");
    expect(result).toEqual({ ok: true, value: "done" });
    expectTypeOf(result).toEqualTypeOf<Result<string>>();
  });

  it("captures a thrown error", async () => {
    /** The error to throw. */
    const error = new Error("failed");
    await expect(
      attempt(() => {
        throw error;
      })
    ).resolves.toEqual({ ok: false, error });
  });

  it("captures a rejection", async () => {
    await expect(attempt(() => Promise.reject("nope"))).resolves.toEqual({
      ok: false,
      error: "nope",
    });
  });
});
