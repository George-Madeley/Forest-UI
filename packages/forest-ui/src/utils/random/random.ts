/**
 * Generates a random version 4 UUID, e.g. `"3b241101-e2bb-4255-8caf-4136c566a962"`. Unlike `crypto.randomUUID`, which
 * browsers only provide in secure contexts (HTTPS or localhost), it also works on pages served over plain HTTP, such as
 * a device's web interface. It draws from `crypto.getRandomValues`, so it is just as unpredictable.
 *
 * @returns The UUID in lower case.
 */
export function randomUuid(): string {
  /** 128 random bits. */
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  /** The bytes as two hex digits each. */
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));
  return [
    hex.slice(0, 4),
    hex.slice(4, 6),
    hex.slice(6, 8),
    hex.slice(8, 10),
    hex.slice(10, 16),
  ]
    .map((group) => group.join(""))
    .join("-");
}
