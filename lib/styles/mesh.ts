import { IconProps, Theme } from "@mui/material";
import { SxProps } from "@mui/material/styles";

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
  color: MeshColor
): SxProps {
  let s1: string | undefined;
  let s2: string | undefined;
  let s3: string | undefined;

  switch (color) {
    case "disabled":
      {
        if (theme.palette.mode === "light") {
          s1 = theme.palette.text.disabled;
          s2 = theme.palette.text.disabled;
          s3 = theme.palette.text.disabled;
        } else {
          s1 = theme.palette.text.disabled;
          s2 = theme.palette.text.disabled;
          s3 = theme.palette.text.disabled;
        }
      }
      break;
    default:
      {
        if (theme.palette.mode === "light") {
          s1 = theme.palette[color ?? "primary"].main;
          s2 = theme.palette[color ?? "primary"].main;
          s3 = theme.palette[color ?? "primary"].dark;
        } else {
          s1 = theme.palette[color ?? "primary"].dark;
          s2 = theme.palette[color ?? "primary"].dark;
          s3 = theme.palette[color ?? "primary"].main;
        }
      }
      break;
  }

  const s = [s1, s2, s3];

  const i0 = Math.floor((seed * 1 - Math.floor(seed * 1)) * s.length);
  const i1 = Math.floor((seed * 2 - Math.floor(seed * 2)) * s.length);
  const i2 = Math.floor((seed * 3 - Math.floor(seed * 3)) * s.length);
  const i3 = Math.floor((seed * 4 - Math.floor(seed * 4)) * s.length);
  const i4 = Math.floor((seed * 5 - Math.floor(seed * 5)) * s.length);

  const c1 = s[i0];
  const c2 = s[i1];
  const c3 = s[i2];
  const c4 = s[i3];
  const c5 = s[i4];

  return {
    backgroundSize: "100% 100%",
    backgroundPosition: "0px 0px, 0px 0px, 0px 0px, 0px 0px, 0px 0px",
    backgroundImage: `
      radial-gradient(49% 81% at 45% 47%, ${c1}45 0%, ${c1}00 100%),
      radial-gradient(113% 91% at 17% -2%, ${c2}FF 1%, ${c2}00 99%),
      radial-gradient(142% 91% at 83% 7%, ${c3}FF 1%, ${c3}00 99%),
      radial-gradient(142% 91% at -6% 74%, ${c4}FF 1%, ${c4}00 99%),
      radial-gradient(142% 91% at 111% 84%, ${c4}FF 0%, ${c5}FF 100%)
    `,
  };
}
