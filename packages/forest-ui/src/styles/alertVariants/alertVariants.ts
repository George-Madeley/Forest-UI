import { alertClasses } from "@mui/material/Alert";
import type { ComponentsVariants, Theme } from "@mui/material/styles";

declare module "@mui/material/Alert" {
  /**
   * Adds the variants of {@link alertVariants} to `Alert`'s `variant` prop.
   */
  interface AlertPropsVariantOverrides {
    /**
     * The `standard` variant's tinted background and colours with the
     * `outlined` variant's border. Added by {@link alertVariants}.
     */
    standardOutlined: true;
  }
}

/** Each Alert colour with the class MUI gives it. */
const colors = [
  ["success", alertClasses.colorSuccess],
  ["info", alertClasses.colorInfo],
  ["warning", alertClasses.colorWarning],
  ["error", alertClasses.colorError],
] as const;

/**
 * Extra `Alert` variants for the theme's `components.MuiAlert.variants`:
 *
 * - `standardOutlined`: the `standard` variant's tinted background, text and
 *   icon colours with the `outlined` variant's border. The background is
 *   opaque, so the alert also reads well over other content, such as a
 *   notification over the page.
 *
 * Importing this module also adds the variants to `Alert`'s `variant` prop.
 *
 * @example
 * ```ts
 * const theme = createTheme({
 *   components: {
 *     MuiAlert: {
 *       defaultProps: { variant: "standardOutlined" },
 *       variants: alertVariants,
 *     },
 *   },
 * });
 * ```
 */
const alertVariants: NonNullable<ComponentsVariants<Theme>["MuiAlert"]> = [
  {
    props: { variant: "standardOutlined" },
    /**
     * Colours each Alert colour like the `standard` variant, with a border.
     */
    style: ({ theme }) => {
      /** Darkens or lightens a colour into text that reads on the tint. */
      const tone =
        theme.palette.mode === "light" ? theme.darken : theme.lighten;
      /** Lightens or darkens a colour into a background tint. */
      const tint =
        theme.palette.mode === "light" ? theme.lighten : theme.darken;
      return Object.fromEntries(
        colors.map(([color, colorClass]) => [
          `&.${colorClass}`,
          {
            color: theme.vars
              ? theme.vars.palette.Alert[`${color}Color`]
              : tone(theme.palette[color].light, 0.6),
            backgroundColor: theme.vars
              ? theme.vars.palette.Alert[`${color}StandardBg`]
              : tint(theme.palette[color].light, 0.9),
            border: `1px solid ${(theme.vars ?? theme).palette[color].light}`,
            [`& .${alertClasses.icon}`]: {
              color: theme.vars
                ? theme.vars.palette.Alert[`${color}IconColor`]
                : theme.palette[color].main,
            },
          },
        ])
      );
    },
  },
];

export default alertVariants;
