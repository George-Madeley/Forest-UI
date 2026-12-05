/**
 * Truncates `value` towards zero to `digits` decimal places, unlike `toFixed`, which rounds.
 *
 * @param value - The number to truncate.
 * @param digits - Number of decimal places to keep.
 * @returns The truncated number.
 */
export function toFixedDown(value: number, digits: number): number {
  /** Scale that moves the kept decimal places left of the point. */
  const factor = 10 ** digits;
  // toPrecision absorbs float error such as 0.29 * 100 = 28.999999999999996
  return Math.trunc(Number((value * factor).toPrecision(15))) / factor;
}

/**
 * Restricts `value` to the inclusive range `[min, max]`.
 *
 * @param value - The number to restrict.
 * @param min - Lower bound.
 * @param max - Upper bound.
 * @returns `min` if `value` is below it, `max` if above it, otherwise `value`.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Arguments of {@link withUnits}. */
export interface WithUnitsOptions {
  /** The numeric value to format. */
  val: number;
  /** Unit label to show with the value. */
  unit: string;
  /** Number of decimal places; omit to keep the value as is. */
  fixed?: number;
}

/**
 * Formats a value followed by its unit, separated by a space.
 *
 * @param options - The value, its unit and the decimal places.
 * @param options.val - The numeric value.
 * @param options.unit - Unit label shown after the value.
 * @param options.fixed - Number of decimal places; omit to keep the value as is.
 * @returns The formatted string, e.g. `"12.50 km"`.
 */
export function withUnits({ val, unit, fixed }: WithUnitsOptions): string {
  return `${fixed === undefined ? val : val.toFixed(fixed)} ${unit}`;
}
