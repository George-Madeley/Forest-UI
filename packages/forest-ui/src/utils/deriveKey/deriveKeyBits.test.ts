import { pbkdf2Sync } from "node:crypto";

import { afterEach, describe, expect, it, vi } from "vitest";

import { deriveKeyBits } from "./deriveKeyBits";
import * as pbkdf2Module from "./pbkdf2";

/**
 * Formats bytes as hex.
 *
 * @param bytes - The bytes.
 * @returns The hex string.
 */
const hex = (bytes: Uint8Array) => Buffer.from(bytes).toString("hex");

/** Parameters like an app's encryption key seed, with fewer iterations. */
const params = {
  password: "pässword",
  salt: "salt",
  iterations: 1000,
  keyLength: 32,
};

/** The expected key for `params` with SHA-512. */
const expected = pbkdf2Sync("pässword", "salt", 1000, 32, "sha512").toString(
  "hex"
);

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("deriveKeyBits", () => {
  it("derives the PBKDF2 key with Web Crypto, SHA-512 by default", async () => {
    /** Spies on the TypeScript fallback. */
    const fallback = vi.spyOn(pbkdf2Module, "pbkdf2");
    expect(hex(await deriveKeyBits(params))).toBe(expected);
    expect(fallback).not.toHaveBeenCalled();
  });

  it("uses the given hash", async () => {
    expect(hex(await deriveKeyBits({ ...params, hash: "SHA-256" }))).toBe(
      pbkdf2Sync("pässword", "salt", 1000, 32, "sha256").toString("hex")
    );
  });

  it("takes the password and salt as bytes", async () => {
    /** UTF-8 encoder. */
    const encoder = new TextEncoder();
    expect(
      hex(
        await deriveKeyBits({
          ...params,
          password: encoder.encode("pässword"),
          salt: encoder.encode("salt"),
        })
      )
    ).toBe(expected);
  });

  it("falls back to TypeScript without Web Crypto, with the same key", async () => {
    vi.stubGlobal("crypto", {
      getRandomValues: crypto.getRandomValues.bind(crypto),
    });
    /** Spies on the TypeScript fallback. */
    const fallback = vi.spyOn(pbkdf2Module, "pbkdf2");
    expect(hex(await deriveKeyBits(params))).toBe(expected);
    expect(fallback).toHaveBeenCalled();
  });

  it.each([
    ["iterations", 0],
    ["iterations", 1.5],
    ["keyLength", 0],
    ["keyLength", Number.NaN],
  ])("rejects %s of %d", async (name, value) => {
    await expect(deriveKeyBits({ ...params, [name]: value })).rejects.toThrow(
      new RangeError(
        `${name} must be a whole number of at least 1, got ${value}`
      )
    );
  });
});
