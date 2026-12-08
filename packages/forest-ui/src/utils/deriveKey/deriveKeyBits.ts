import { pbkdf2, Pbkdf2Hash } from "./pbkdf2";

/** What {@link deriveKey} derives a key from. */
export interface DeriveKeyParams {
  /** The password; a string is encoded as UTF-8. */
  password: string | Uint8Array;
  /** The salt; a string is encoded as UTF-8. */
  salt: string | Uint8Array;
  /** How many times to apply the HMAC; a whole number of at least 1. */
  iterations: number;
  /** Bytes of key to derive; a whole number of at least 1. */
  keyLength: number;
  /** The hash function of the HMAC. Defaults to `"SHA-512"`. */
  hash?: Pbkdf2Hash;
}

/**
 * Encodes a string as UTF-8, or returns bytes as they are.
 *
 * @param value - The string or bytes.
 * @returns The bytes.
 */
function toBytes(value: string | Uint8Array): Uint8Array<ArrayBuffer> {
  return typeof value === "string"
    ? new TextEncoder().encode(value)
    : new Uint8Array(value);
}

/**
 * Derives a key with PBKDF2 on the calling thread: with Web Crypto when the context provides it, else with the
 * TypeScript implementation, as on a page served over plain HTTP.
 *
 * @param params - The password, salt, iterations, key length and hash.
 * @param params.password - The password; a string is encoded as UTF-8.
 * @param params.salt - The salt; a string is encoded as UTF-8.
 * @param params.iterations - How many times to apply the HMAC.
 * @param params.keyLength - Bytes of key to derive.
 * @param params.hash - The hash function of the HMAC.
 * @returns The derived key.
 * @throws RangeError if `iterations` or `keyLength` isn't a whole number of at least 1.
 */
export async function deriveKeyBits({
  password,
  salt,
  iterations,
  keyLength,
  hash = "SHA-512",
}: DeriveKeyParams): Promise<Uint8Array> {
  for (const [name, value] of [
    ["iterations", iterations],
    ["keyLength", keyLength],
  ] as const) {
    if (!Number.isInteger(value) || value < 1) {
      throw new RangeError(
        `${name} must be a whole number of at least 1, got ${value}`
      );
    }
  }
  /** The password's bytes. */
  const passwordBytes = toBytes(password);
  /** The salt's bytes. */
  const saltBytes = toBytes(salt);
  /** Web Crypto, which browsers only provide in secure contexts. */
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    return pbkdf2(passwordBytes, saltBytes, iterations, keyLength, hash);
  }
  /** The password as a Web Crypto key. */
  const key = await subtle.importKey("raw", passwordBytes, "PBKDF2", false, [
    "deriveBits",
  ]);
  return new Uint8Array(
    await subtle.deriveBits(
      { name: "PBKDF2", salt: saltBytes, iterations, hash },
      key,
      keyLength * 8
    )
  );
}
