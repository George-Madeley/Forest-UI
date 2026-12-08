import { pbkdf2Sync } from "node:crypto";

import { describe, expect, it } from "vitest";

import { pbkdf2 } from "./pbkdf2";

/** Encodes text as UTF-8. */
const utf8 = (text: string) => new TextEncoder().encode(text);

describe("pbkdf2", () => {
  it.each([
    ["SHA-256", "sha256"],
    ["SHA-512", "sha512"],
  ] as const)("matches Node for %s", (hash, nodeHash) => {
    for (const [password, salt, iterations, length] of [
      ["password", "salt", 1, 32],
      ["password", "salt", 2, 64],
      ["password", "salt", 4096, 20],
      [
        "passwordPASSWORDpassword",
        "saltSALTsaltSALTsaltSALTsaltSALTsalt",
        100,
        100,
      ],
      ["", "", 3, 16],
      ["x".repeat(200), "salt", 5, 40],
      ["pässwörd 🔑", "sält", 7, 129],
    ] as const) {
      expect(
        Buffer.from(
          pbkdf2(utf8(password), utf8(salt), iterations, length, hash)
        ).toString("hex")
      ).toBe(
        pbkdf2Sync(password, salt, iterations, length, nodeHash).toString("hex")
      );
    }
  });
});
