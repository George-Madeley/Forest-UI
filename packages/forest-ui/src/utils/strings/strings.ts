/**
 * Capitalises the first character of every whitespace-separated word. The rest of each word is
 * left unchanged, so `"hELLO"` becomes `"HELLO"`.
 *
 * @param str - The string to title-case.
 * @returns The title-cased string.
 */
export function toTitleCase(str: string): string {
  return str.replace(
    /\w\S*/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1)
  );
}

/** Options of {@link formatSerial}. */
export interface FormatSerialOptions {
  /** Characters per group; must be at least 1. Defaults to `2`. */
  groupSize?: number;
  /** Text between groups. Defaults to `":"`. */
  separator?: string;
  /** Characters kept, before grouping; the rest are dropped. Defaults to all. */
  maxLength?: number;
}

/**
 * Formats a serial number as upper-case groups of letters and digits, e.g. `"ab12cd34"` as `"AB:12:CD:34"`. Every
 * other character, such as existing separators, is removed first.
 *
 * @param value - The raw serial number.
 * @param options - Group size, separator and maximum length.
 * @param options.groupSize - Characters per group.
 * @param options.separator - Text between groups.
 * @param options.maxLength - Characters kept, before grouping.
 * @returns The formatted serial number; an empty string if `value` has no letters or digits.
 * @throws RangeError if `groupSize` is less than 1.
 */
export function formatSerial(
  value: string,
  { groupSize = 2, separator = ":", maxLength }: FormatSerialOptions = {}
): string {
  if (groupSize < 1) {
    throw new RangeError(`groupSize must be at least 1, got ${groupSize}`);
  }
  /** Letters and digits of `value`, upper-cased and cut to `maxLength`. */
  const characters = value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, maxLength);
  /** The characters split into groups. */
  const groups = Array.from(
    { length: Math.ceil(characters.length / groupSize) },
    (_, index) => characters.slice(index * groupSize, (index + 1) * groupSize)
  );
  return groups.join(separator);
}

/**
 * Formats a value as an upper-case MAC address, e.g. `"aa-bb-cc-dd-ee-ff"` as `"AA:BB:CC:DD:EE:FF"`. Characters that
 * aren't hex digits are removed and only the first 12 digits are kept; shorter values are grouped as far as they go.
 *
 * @param value - The raw MAC address, or a serial number made from one.
 * @param separator - Text between the byte pairs. Defaults to `":"`.
 * @returns The formatted address; an empty string if `value` has no hex digits.
 */
export function formatMacAddress(value: string, separator = ":"): string {
  return formatSerial(value.replace(/[^0-9a-f]/gi, ""), {
    separator,
    maxLength: 12,
  });
}
