import { Serializable } from "../types";

export interface EncodeOptions {
  /**
   * Prefix used to mark base64-encoded bytes when converted to string.
   * Default: "base64:"
   *
   * Note: if your application may have real strings starting with this prefix,
   * choose a less likely prefix (for example "__bytes_b64__:").
   */
  base64Prefix?: string;
}

const DEFAULT_PREFIX = "base64:";

/** Convert a Uint8Array to a base64 string. Works in Node and browsers. */
export function base64FromBytes(bytes: Uint8Array): string {
  // Node Buffer
  if (typeof Buffer !== "undefined" && typeof Buffer.from === "function") {
    return Buffer.from(bytes).toString("base64");
  }

  // Browser: use btoa on a binary string
  let binary = "";
  const chunkSize = 0x8000; // smaller chunks to avoid stack/argument limits
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(
      null,
      Array.prototype.slice.call(chunk)
    );
  }
  return btoa(binary);
}

/** Convert a base64 string to Uint8Array. Works in Node and browsers. */
export function bytesFromBase64(b64: string): Uint8Array {
  if (typeof Buffer !== "undefined" && typeof Buffer.from === "function") {
    const buf = Buffer.from(b64, "base64");
    // Return a Uint8Array view over the Buffer
    return new Uint8Array(buf);
  }

  const binary = atob(b64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/** Internal: whether a value is a plain object (not Date, not ArrayBuffer, not Uint8Array, etc.) */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  // Exclude arrays, typed arrays, Date, Map, Set, etc.
  if (Array.isArray(value)) return false;
  if (ArrayBuffer.isView(value)) return false; // covers Uint8Array and other typed arrays
  if (value instanceof ArrayBuffer) return false;
  if (value instanceof Date) return false;
  return (
    Object.getPrototypeOf(value) === Object.prototype ||
    Object.getPrototypeOf(value) === null
  );
}

/**
 * Recursively converts any Uint8Array found in the input to a base64 string prefixed with the configured marker.
 * Returns a new (deep-copied) structure; does not mutate the input.
 */
export function encodeProtoMessage<T = unknown>(
  input: T,
  opts?: EncodeOptions
): Serializable {
  const prefix = opts?.base64Prefix ?? DEFAULT_PREFIX;

  function walk(value: unknown): Serializable {
    if (value == null) return value;

    // Uint8Array and Node Buffer (Buffer extends Uint8Array)
    if (value instanceof Uint8Array) {
      return prefix + base64FromBytes(value);
    }

    // Array
    if (Array.isArray(value)) {
      return value.map(walk);
    }

    // Plain object
    if (isPlainObject(value)) {
      const out: Record<keyof typeof value, Serializable> = {};
      for (const key of Object.keys(value)) {
        out[key] = walk(value[key]);
      }
      return out;
    }

    // For other object types (class instances, Date, Map...), preserve as-is.
    // If you need special handling for Maps etc., add it here.
    return value;
  }

  return walk(input);
}

/**
 * Convenience wrapper: encode and JSON.stringify in one call.
 * Produces a string safe to send as application/json.
 */
export function encodeProtoMessageJson<T>(
  input: T,
  opts?: EncodeOptions
): string {
  const encoded = encodeProtoMessage(input, opts);
  return JSON.stringify(encoded);
}

/**
 * Recursively converts strings starting with the configured base64 prefix back to Uint8Array.
 * Accepts either a parsed JSON object or will parse JSON string input automatically.
 *
 * Returns a new (deep-copied) structure; does not mutate the input.
 */
export function decodeProtoMessage<T>(input: string, opts?: EncodeOptions): T {
  const prefix = opts?.base64Prefix ?? DEFAULT_PREFIX;

  function walk(value: Serializable): unknown {
    if (value == null) return value;

    // If it's a string that was used to encode bytes
    if (typeof value === "string" && value.startsWith(prefix)) {
      const b64 = value.slice(prefix.length);
      return bytesFromBase64(b64);
    }

    // Array
    if (Array.isArray(value)) {
      return value.map(walk);
    }

    // Plain object
    if (isPlainObject(value)) {
      const out: Record<keyof typeof value, unknown> = {};
      for (const key of Object.keys(value)) {
        out[key] = walk(value[key] as Serializable);
      }
      return out;
    }

    // Leave other types as-is
    return value;
  }

  return walk(input) as T;
}

/**
 * Convenience wrapper: accepts a JSON string (the output of encodeProtoMessageJson),
 * parses it and decodes bytes back into Uint8Array.
 */
export function decodeProtoMessageFromJson<T>(
  json: string,
  opts?: EncodeOptions
): T {
  const parsed = JSON.parse(json);
  return decodeProtoMessage<T>(parsed, opts);
}
