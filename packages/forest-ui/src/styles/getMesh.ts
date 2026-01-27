"use client";

import { SystemCssProperties } from "@mui/system/styleFunctionSx";

/**
 * Generates a background mesh style
 * @param backgroundColor - The background color of the mesh
 * @param colors- The colors of the mesh
 * @param seed - The seed to make the random mesh deterministic
 * @returns The styling for the mesh
 */
export default function getMesh<Theme extends object = object>(
  backgroundColor: SystemCssProperties<Theme>["backgroundColor"],
  colors: SystemCssProperties<Theme>["color"][],
  seed?: number
): Pick<
  SystemCssProperties<Theme>,
  | "backgroundSize"
  | "backgroundPosition"
  | "backgroundColor"
  | "backgroundImage"
> {
  seed = seed ?? Math.random();
  return {
    backgroundSize: "100% 100%",
    backgroundPosition: "0px 0px, 0px 0px, 0px 0px, 0px 0px, 0px 0px",
    backgroundColor,
    backgroundImage: (theme) => {
      const i0 = Math.floor((seed * 1 - Math.floor(seed * 1)) * colors.length);
      const i1 = Math.floor((seed * 2 - Math.floor(seed * 2)) * colors.length);
      const i2 = Math.floor((seed * 3 - Math.floor(seed * 3)) * colors.length);
      const i3 = Math.floor((seed * 4 - Math.floor(seed * 4)) * colors.length);
      const i4 = Math.floor((seed * 5 - Math.floor(seed * 5)) * colors.length);
      const i5 = Math.floor((seed * 6 - Math.floor(seed * 6)) * colors.length);
      const i6 = Math.floor((seed * 7 - Math.floor(seed * 7)) * colors.length);

      const c0 =
        typeof colors[i0] === "function" ? colors[i0](theme) : colors[i0];
      const c1 =
        typeof colors[i1] === "function" ? colors[i1](theme) : colors[i1];
      const c2 =
        typeof colors[i2] === "function" ? colors[i2](theme) : colors[i2];
      const c3 =
        typeof colors[i3] === "function" ? colors[i3](theme) : colors[i3];
      const c4 =
        typeof colors[i4] === "function" ? colors[i4](theme) : colors[i4];
      const c5 =
        typeof colors[i5] === "function" ? colors[i5](theme) : colors[i5];
      const c6 =
        typeof colors[i6] === "function" ? colors[i6](theme) : colors[i6];

      return `
      radial-gradient(at 40% 20%, ${c0} 0px, transparent 50%),
      radial-gradient(at 80% 0%, ${c1} 0px, transparent 50%),
      radial-gradient(at 0% 50%, ${c2} 0px, transparent 50%),
      radial-gradient(at 80% 50%, ${c3} 0px, transparent 50%),
      radial-gradient(at 0% 100%, ${c4} 0px, transparent 50%),
      radial-gradient(at 80% 100%, ${c5} 0px, transparent 50%),
      radial-gradient(at 0% 0%, ${c6} 0px, transparent 50%);
    `;
    },
  };
}
