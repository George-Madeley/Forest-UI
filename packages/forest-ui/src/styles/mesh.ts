import { IconProps } from "@mui/material/Icon";
import { rgbToHex, SxProps, Theme } from "@mui/material/styles";

/**
 * Supported colors for the background mesh
 */
export type MeshColor = ExplicitExclude<
  IconProps["color"],
  "inherit" | "action"
>;

/**
 * Generates a background mesh style
 * @param theme - Theme MUI theme to get the colors from
 * @param seed - The seed to make the random mesh deterministic
 * @param color - The color of the mesh. Default to "primary"
 * @returns The styling for the mesh
 */
export default function getMesh(
  theme: Theme,
  seed: number,
  color: MeshColor = "primary"
): SxProps {
  let s1: string | undefined;
  let s2: string | undefined;
  let s3: string | undefined;

  switch (color) {
    case "disabled":
      if (theme.palette.mode === "light") {
        s1 = theme.palette.text.disabled;
        s2 = theme.palette.text.disabled;
        s3 = theme.palette.text.disabled;
      } else {
        s1 = theme.palette.text.disabled;
        s2 = theme.palette.text.disabled;
        s3 = theme.palette.text.disabled;
      }
      break;
    default:
      if (theme.palette.mode === "light") {
        s1 = theme.palette[color ?? "primary"].light;
        s2 = theme.palette[color ?? "primary"].main;
        s3 = theme.palette[color ?? "primary"].light;
      } else {
        s1 = theme.palette[color ?? "primary"].dark;
        s2 = theme.palette[color ?? "primary"].dark;
        s3 = theme.palette[color ?? "primary"].main;
      }
      break;
  }

  const s = [s1, s2, s3];

  const i0 = Math.floor((seed * 1 - Math.floor(seed * 1)) * s.length);
  const i1 = Math.floor((seed * 2 - Math.floor(seed * 2)) * s.length);
  const i2 = Math.floor((seed * 3 - Math.floor(seed * 3)) * s.length);
  const i3 = Math.floor((seed * 4 - Math.floor(seed * 4)) * s.length);
  const i4 = Math.floor((seed * 5 - Math.floor(seed * 5)) * s.length);
  const i5 = Math.floor((seed * 6 - Math.floor(seed * 6)) * s.length);
  const i6 = Math.floor((seed * 7 - Math.floor(seed * 7)) * s.length);

  const c1 = rgbToHex(s[i0]);
  const c2 = rgbToHex(s[i1]);
  const c3 = rgbToHex(s[i2]);
  const c4 = rgbToHex(s[i3]);
  const c5 = rgbToHex(s[i4]);
  const c6 = rgbToHex(s[i5]);
  const c7 = rgbToHex(s[i6]);

  return {
    backgroundSize: "100% 100%",
    backgroundPosition: "0px 0px, 0px 0px, 0px 0px, 0px 0px, 0px 0px",
    backgroundColor: theme.palette.primary.light,
    backgroundImage: `
      radial-gradient(at 40% 20%, ${c1} 0px, transparent 50%),
      radial-gradient(at 80% 0%, ${c2} 0px, transparent 50%),
      radial-gradient(at 0% 50%, ${c3} 0px, transparent 50%),
      radial-gradient(at 80% 50%, ${c4} 0px, transparent 50%),
      radial-gradient(at 0% 100%, ${c5} 0px, transparent 50%),
      radial-gradient(at 80% 100%, ${c6} 0px, transparent 50%),
      radial-gradient(at 0% 0%, ${c7} 0px, transparent 50%);
    `,
  };
}
