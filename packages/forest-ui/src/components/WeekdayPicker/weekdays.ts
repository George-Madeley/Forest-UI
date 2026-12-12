/**
 * The days of the week, in order from Monday.
 */
export const weekdays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

/**
 * A day of the week.
 */
export type Weekday = (typeof weekdays)[number];

/**
 * Packs days into a bitmask: Monday is 1, Tuesday 2, Wednesday 4, and so on to
 * Sunday, 64.
 *
 * @param days - The days to set, in any order; repeats count once.
 * @returns The bitmask, from 0 (no days) to 127 (every day).
 *
 * @example
 * ```ts
 * weekdaysToMask(["monday", "friday"]); // 17
 * ```
 */
export function weekdaysToMask(days: readonly Weekday[]): number {
  return days.reduce((mask, day) => mask | (1 << weekdays.indexOf(day)), 0);
}

/**
 * Unpacks a bitmask made by `weekdaysToMask` into days. Bits above Sunday's
 * are ignored.
 *
 * @param mask - The bitmask: Monday is 1, Tuesday 2, and so on to Sunday, 64.
 * @returns The days set in the mask, in order from Monday.
 *
 * @example
 * ```ts
 * maskToWeekdays(17); // ["monday", "friday"]
 * ```
 */
export function maskToWeekdays(mask: number): Weekday[] {
  return weekdays.filter((_day, index) => (mask & (1 << index)) !== 0);
}
