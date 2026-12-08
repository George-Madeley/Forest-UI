import { decomposeColor, hslToRgb, recomposeColor } from "@mui/material/styles";

/**
 * Hashes a string to a hue with FNV-1a and a final avalanche, so strings that differ only in their last character get
 * distant hues.
 *
 * @param seed - The string to hash.
 * @returns A hue in `[0, 360)`.
 */
function hashHue(seed: string): number {
  /** The running hash. */
  let hash = 0x811c9dc5;
  for (const character of seed) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b);
  hash ^= hash >>> 13;
  return (hash >>> 0) % 360;
}

/**
 * Measures the angle between two hues around the colour wheel.
 *
 * @param a - First hue in degrees.
 * @param b - Second hue in degrees.
 * @returns The shorter angle between them, in `[0, 180]`.
 */
function hueDistance(a: number, b: number): number {
  /** Angle between the hues one way round. */
  const distance = Math.abs(a - b) % 360;
  return Math.min(distance, 360 - distance);
}

/** Options of {@link distinctHues}. */
export interface DistinctHuesOptions {
  /** Hues already in use elsewhere, which the seeds' hues also keep clear of. */
  reserved?: number[];
  /** Minimum angle in degrees between any two hues. Defaults to `45`. */
  minSeparation?: number;
}

/**
 * Gives each seed, such as a device ID, a hue that stays the same across sessions and browsers and is at least
 * `minSeparation` degrees from every other. Each seed keeps its hashed hue unless that clashes, in which case it moves
 * to the nearest free hue. Seeds are placed one at a time, so the separation is guaranteed for up to
 * `ceil(360 / (2 * minSeparation))` seeds (4 at the default 45°) and usually holds for more; when no free hue is
 * left, a seed gets the hue furthest from the rest.
 *
 * @param seeds - The strings to give hues; duplicates share one.
 * @param options - Reserved hues and the minimum separation.
 * @param options.reserved - Hues the seeds' hues keep clear of.
 * @param options.minSeparation - Minimum angle between any two hues.
 * @returns Each seed's hue, in `[0, 360)`.
 */
export function distinctHues(
  seeds: Iterable<string>,
  { reserved = [], minSeparation = 45 }: DistinctHuesOptions = {}
): Map<string, number> {
  /** The hues assigned so far. */
  const hues = new Map<string, number>();
  // Sorted so the hues don't depend on the order the seeds arrive in.
  for (const seed of [...new Set(seeds)].sort()) {
    /** Hues the seed must keep clear of. */
    const taken = [...reserved, ...hues.values()];
    /**
     * Measures how far a hue is from the nearest taken one.
     *
     * @param hue - The hue to measure.
     * @returns The angle to the nearest taken hue, or 360 if none are taken.
     */
    const clearance = (hue: number) =>
      Math.min(360, ...taken.map((other) => hueDistance(hue, other)));
    /** The seed's own hue. */
    const base = hashHue(seed);
    /** The free hue nearest to `base`, else the hue furthest from the taken ones. */
    const hue =
      Array.from({ length: 181 }, (_, offset) => [base + offset, base - offset])
        .flat()
        .map((candidate) => (candidate + 360) % 360)
        .find((candidate) => clearance(candidate) >= minSeparation) ??
      Array.from({ length: 360 }, (_, candidate) => candidate).reduce(
        (best, candidate) =>
          clearance(candidate) > clearance(best) ? candidate : best,
        base
      );
    hues.set(seed, hue);
  }
  return hues;
}

/**
 * Converts any CSS colour MUI's `decomposeColor` accepts to sRGB channels in `[0, 1]`.
 *
 * @param color - The colour, e.g. `"#1976d2"`, `"rgb(25 118 210)"` or `"hsl(210 79% 46%)"`.
 * @returns The red, green and blue channels, and the alpha.
 */
function toRgb(color: string): {
  rgb: [number, number, number];
  alpha: number;
} {
  /** The colour's type and channel values. */
  const decomposed = decomposeColor(color);
  /** The same colour in the `rgb` or `color()` space. */
  const { type, values } = decomposed.type.startsWith("hsl")
    ? decomposeColor(hslToRgb(color))
    : decomposed;
  /** Divisor that brings the channels to `[0, 1]`; `color()` channels already are. */
  const scale = type === "color" ? 1 : 255;
  return {
    rgb: [values[0] / scale, values[1] / scale, values[2] / scale],
    alpha: values[3] ?? 1,
  };
}

/**
 * Gets the OKLCH hue of a CSS colour, the hue {@link hueColor} draws with. OKLCH hues are perceptual, so the hue of a
 * theme colour can be reserved in {@link distinctHues}.
 *
 * @param color - Any colour MUI's `decomposeColor` accepts, e.g. a theme palette colour.
 * @returns The hue in `[0, 360)`.
 */
export function colorHue(color: string): number {
  // sRGB to OKLab, per https://bottosson.github.io/posts/oklab/
  /** Linear-light red, green and blue. */
  const [r, g, b] = toRgb(color).rgb.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  );
  /** Cone response to long wavelengths. */
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  /** Cone response to medium wavelengths. */
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  /** Cone response to short wavelengths. */
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  /** Green–red axis. */
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  /** Blue–yellow axis. */
  const bAxis = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return (Math.round((Math.atan2(bAxis, a) * 180) / Math.PI) + 360) % 360;
}

/** Options of {@link hueColor}. */
export interface HueColorOptions {
  /** OKLCH lightness in `[0, 1]`. Defaults to `0.6`. */
  lightness?: number;
  /** OKLCH chroma, from `0` (grey) to about `0.37`. Defaults to `0.2`. */
  chroma?: number;
}

/**
 * Builds an OKLCH colour from a hue. Colours of the same lightness and chroma look equally light whatever their hue,
 * so none washes out against the background, unlike HSL.
 *
 * @param hue - The hue in degrees, e.g. from {@link distinctHues}.
 * @param options - Lightness and chroma.
 * @param options.lightness - OKLCH lightness in `[0, 1]`.
 * @param options.chroma - OKLCH chroma.
 * @returns A CSS `oklch()` colour.
 */
export function hueColor(
  hue: number,
  { lightness = 0.6, chroma = 0.2 }: HueColorOptions = {}
): string {
  return `oklch(${lightness} ${chroma} ${hue})`;
}

/** Options of {@link seededColor}. */
export interface SeededColorOptions {
  /** HSL saturation in percent. Defaults to `70`. */
  saturation?: number;
  /** HSL lightness in percent. Defaults to `50`. */
  lightness?: number;
  /** Opacity in `[0, 1]`. Defaults to `1`. */
  alpha?: number;
}

/**
 * Picks a colour from a string, always the same for the same string, e.g. for an avatar. Unlike {@link distinctHues},
 * two strings may get similar colours.
 *
 * @param seed - The string to pick the colour from; without one the hue is 0 (red).
 * @param options - Saturation, lightness and opacity.
 * @param options.saturation - HSL saturation in percent.
 * @param options.lightness - HSL lightness in percent.
 * @param options.alpha - Opacity in `[0, 1]`.
 * @returns A CSS `hsl()` colour.
 */
export function seededColor(
  seed: string | undefined,
  { saturation = 70, lightness = 50, alpha = 1 }: SeededColorOptions = {}
): string {
  return `hsl(${seed === undefined ? 0 : hashHue(seed)} ${saturation}% ${lightness}% / ${alpha})`;
}

/**
 * Mixes two CSS colours channel by channel in sRGB, alpha included.
 *
 * @param from - The colour at `weight` 0.
 * @param to - The colour at `weight` 1.
 * @param weight - How far to go from `from` to `to`, in `[0, 1]`; values outside are clamped.
 * @returns The mixed colour as CSS `rgb()` or `rgba()`.
 */
export function blendColors(from: string, to: string, weight: number): string {
  /** `weight` restricted to `[0, 1]`. */
  const t = Math.min(Math.max(weight, 0), 1);
  /** Channels of `from`. */
  const start = toRgb(from);
  /** Channels of `to`. */
  const end = toRgb(to);
  /** Mixed red, green and blue in `[0, 255]`. */
  const rgb = start.rgb.map((value, index) =>
    Math.round((value + (end.rgb[index] - value) * t) * 255)
  );
  /** Mixed alpha. */
  const alpha = start.alpha + (end.alpha - start.alpha) * t;
  return alpha === 1
    ? recomposeColor({ type: "rgb", values: [rgb[0], rgb[1], rgb[2]] })
    : recomposeColor({
        type: "rgba",
        values: [rgb[0], rgb[1], rgb[2], Number(alpha.toFixed(3))],
      });
}
