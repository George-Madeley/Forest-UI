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

/** Options of {@link formatBytes} and {@link formatBitrate}. */
export interface FormatUnitOptions {
  /** Maximum decimal places; trailing zeros are dropped. Defaults to `1`. */
  decimals?: number;
}

/** Options of {@link formatBytes}. */
export interface FormatBytesOptions extends FormatUnitOptions {
  /** Use powers of 1024 and IEC units (`KiB`, `MiB`) instead of 1000 and SI units (`kB`, `MB`). */
  binary?: boolean;
}

/** SI byte units, each 1000 times the last. */
const siByteUnits = ["B", "kB", "MB", "GB", "TB", "PB"];
/** IEC byte units, each 1024 times the last. */
const iecByteUnits = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
/** Bitrate units, each 1000 times the last. */
const bitrateUnits = ["bps", "kbps", "Mbps", "Gbps", "Tbps"];

/**
 * Scales `value` to the largest unit it reaches and formats it with that unit.
 *
 * @param value - The value in the first unit.
 * @param base - Factor between consecutive units.
 * @param units - Unit labels, smallest first.
 * @param decimals - Maximum decimal places.
 * @returns The formatted value, e.g. `"1.5 MB"`.
 */
function formatScaled(
  value: number,
  base: number,
  units: string[],
  decimals: number
): string {
  /** Magnitude, scaled down unit by unit. */
  let scaled = Math.abs(value);
  /** Index of the unit `scaled` is in. */
  let unit = 0;
  while (scaled >= base && unit < units.length - 1) {
    scaled /= base;
    unit++;
  }
  /** Scaled value with the sign restored and trailing zeros dropped. */
  const rounded = Number((Math.sign(value) * scaled).toFixed(decimals));
  return `${rounded} ${units[unit]}`;
}

/**
 * Formats a number of bytes in the largest unit it reaches, e.g. `1500000` as `"1.5 MB"`.
 *
 * @param bytes - The number of bytes.
 * @param options - Decimal places and whether to use binary units.
 * @param options.binary - Use powers of 1024 and IEC units.
 * @param options.decimals - Maximum decimal places.
 * @returns The formatted size.
 */
export function formatBytes(
  bytes: number,
  { binary = false, decimals = 1 }: FormatBytesOptions = {}
): string {
  return binary
    ? formatScaled(bytes, 1024, iecByteUnits, decimals)
    : formatScaled(bytes, 1000, siByteUnits, decimals);
}

/**
 * Formats a bitrate in bits per second in the largest unit it reaches, e.g. `2500000` as `"2.5 Mbps"`.
 *
 * @param bitsPerSecond - The bitrate in bits per second.
 * @param options - Decimal places.
 * @param options.decimals - Maximum decimal places.
 * @returns The formatted bitrate.
 */
export function formatBitrate(
  bitsPerSecond: number,
  { decimals = 1 }: FormatUnitOptions = {}
): string {
  return formatScaled(bitsPerSecond, 1000, bitrateUnits, decimals);
}
