"use client";

import { CSSObject, Theme } from "@mui/material/styles";

/**
 * A mesh colour: any CSS colour, or a function that picks one from the theme.
 */
export type MeshColor<TTheme extends Theme = Theme> =
  | string
  | ((theme: TTheme) => string);

/**
 * Generates a background mesh style
 * @param theme - The theme used to resolve theme-dependent colors
 * @param colors - The colors of the mesh
 * @param seed - The seed to make the random mesh deterministic. Seeds in
 * [0, 1) are used as they are; other numbers, including whole numbers, are
 * hashed into that range first, so each gives its own mesh.
 * @returns The styling for the mesh
 */
export default function getMesh<TTheme extends Theme = Theme>(
  theme: TTheme,
  colors: MeshColor<TTheme>[],
  seed?: number
): Pick<
  CSSObject,
  "backgroundSize" | "backgroundPosition" | "backgroundImage"
> {
  seed = seed ?? Math.random();
  // Only the fraction of seed × n is used, so spread seeds outside [0, 1).
  if (!(seed >= 0 && seed < 1)) {
    /** The seed hashed into [0, 1); non-finite seeds hash as 0. */
    const hashed = Math.sin(Number.isFinite(seed) ? seed : 0) * 10000;
    seed = hashed - Math.floor(hashed);
  }

  /** Index into `colors` derived from the fractional part of `seed * 1`. */
  const i0 = Math.floor((seed * 1 - Math.floor(seed * 1)) * colors.length);
  /** Index into `colors` derived from the fractional part of `seed * 2`. */
  const i1 = Math.floor((seed * 2 - Math.floor(seed * 2)) * colors.length);
  /** Index into `colors` derived from the fractional part of `seed * 3`. */
  const i2 = Math.floor((seed * 3 - Math.floor(seed * 3)) * colors.length);
  /** Index into `colors` derived from the fractional part of `seed * 4`. */
  const i3 = Math.floor((seed * 4 - Math.floor(seed * 4)) * colors.length);
  /** Index into `colors` derived from the fractional part of `seed * 5`. */
  const i4 = Math.floor((seed * 5 - Math.floor(seed * 5)) * colors.length);
  /** Index into `colors` derived from the fractional part of `seed * 6`. */
  const i5 = Math.floor((seed * 6 - Math.floor(seed * 6)) * colors.length);
  /** Index into `colors` derived from the fractional part of `seed * 7`. */
  const i6 = Math.floor((seed * 7 - Math.floor(seed * 7)) * colors.length);

  /** Colour of the gradient at 40% 20%, resolved against `theme` if it is a callback. */
  const c0 = typeof colors[i0] === "function" ? colors[i0](theme) : colors[i0];
  /** Colour of the gradient at 80% 0%, resolved against `theme` if it is a callback. */
  const c1 = typeof colors[i1] === "function" ? colors[i1](theme) : colors[i1];
  /** Colour of the gradient at 0% 50%, resolved against `theme` if it is a callback. */
  const c2 = typeof colors[i2] === "function" ? colors[i2](theme) : colors[i2];
  /** Colour of the gradient at 80% 50%, resolved against `theme` if it is a callback. */
  const c3 = typeof colors[i3] === "function" ? colors[i3](theme) : colors[i3];
  /** Colour of the gradient at 0% 100%, resolved against `theme` if it is a callback. */
  const c4 = typeof colors[i4] === "function" ? colors[i4](theme) : colors[i4];
  /** Colour of the gradient at 80% 100%, resolved against `theme` if it is a callback. */
  const c5 = typeof colors[i5] === "function" ? colors[i5](theme) : colors[i5];
  /** Colour of the gradient at 0% 0%, resolved against `theme` if it is a callback. */
  const c6 = typeof colors[i6] === "function" ? colors[i6](theme) : colors[i6];

  return {
    backgroundSize: "100% 100%",
    backgroundPosition: "0px 0px, 0px 0px, 0px 0px, 0px 0px, 0px 0px",
    backgroundImage: `
      radial-gradient(at 40% 20%, ${c0} 0px, transparent 50%),
      radial-gradient(at 80% 0%, ${c1} 0px, transparent 50%),
      radial-gradient(at 0% 50%, ${c2} 0px, transparent 50%),
      radial-gradient(at 80% 50%, ${c3} 0px, transparent 50%),
      radial-gradient(at 0% 100%, ${c4} 0px, transparent 50%),
      radial-gradient(at 80% 100%, ${c5} 0px, transparent 50%),
      radial-gradient(at 0% 0%, ${c6} 0px, transparent 50%);
    `,
  };
}
