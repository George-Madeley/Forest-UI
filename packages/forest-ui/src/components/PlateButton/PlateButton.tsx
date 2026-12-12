"use client";

import Button, { buttonClasses, ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import {
  getContrastRatio,
  PaletteColor,
  styled,
  Theme,
  useThemeProps,
} from "@mui/material/styles";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { forwardRef, useId, useState } from "react";

import getMesh from "../../styles/getMesh";
import { mergeClasses } from "../../utils/classes";
import plateButtonClasses, {
  PlateButtonClasses,
  plateButtonName,
} from "./plateButtonClasses";

/**
 * A palette colour of `Button`.
 */
type PlateButtonPaletteColor = Exclude<
  NonNullable<ButtonProps["color"]>,
  "inherit"
>;

/**
 * Plate button props.
 *
 * Extends {@link ButtonProps} (minus `color`, `startIcon`, `endIcon`, which
 * are replaced or restricted) with a randomizable mesh background.
 */
export interface PlateButtonProps extends Omit<
  ButtonProps,
  "color" | "startIcon" | "endIcon" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<PlateButtonClasses>;
  /**
   * Seed for the background mesh. If undefined, a random seed is picked once
   * per mount, so the mesh stays the same across re-renders. Any number
   * works; see {@link getMesh}.
   */
  seed?: number;
  /**
   * The colour of the button's mesh background, content, and hover state: a
   * palette colour, or any hex, `rgb()`, `hsl()` or `color()` colour, whose
   * shades come from `theme.palette.augmentColor`, and whose text is white or
   * black, whichever contrasts more with the mesh. CSS colour names and
   * variables can't be used, as their shades can't be computed: the button
   * falls back to `"primary"`.
   * @default "primary"
   */
  color?: PlateButtonPaletteColor | (string & {});
  /**
   * Icon rendered as a large, faded watermark in the bottom-right corner of
   * the button.
   */
  icon?: ButtonProps["startIcon"];
}

/**
 * Internal owner state used to drive mesh and colour styling for the
 * `PlateButton` component.
 */
interface PlateButtonOwnerState extends PlateButtonProps {
  /**
   * Resolved seed used for the mesh background. Always defined, since a
   * random seed is generated when `seed` is not provided.
   */
  resolvedSeed: number;
  /**
   * Resolved colour, always defined (`"primary"` by default).
   */
  resolvedColor: NonNullable<PlateButtonProps["color"]>;
}

/** Text colours for computed shades, as in MUI's palette. */
const white = "#fff";
/** Dark text colour for computed shades. */
const black = "rgba(0, 0, 0, 0.87)";

/**
 * Gets the shades of a palette colour, or computes them for any other colour.
 *
 * @param theme - The current theme.
 * @param color - A palette colour, or a colour `augmentColor` can parse.
 * @returns The colour's shades and contrast text.
 */
function getPlateColor(
  theme: Theme,
  color: NonNullable<PlateButtonProps["color"]>
): Pick<PaletteColor, "light" | "main" | "dark" | "contrastText"> {
  /** The palette entry of `color`, when it names one. */
  const paletteColor: PaletteColor | undefined =
    theme.palette[color as PlateButtonPaletteColor];
  if (typeof paletteColor?.main === "string") {
    return (theme.vars ?? theme).palette[color as PlateButtonPaletteColor];
  }
  /** The computed shades, with the theme's contrast text. */
  let shades: PaletteColor;
  try {
    shades = theme.palette.augmentColor({ color: { main: color } });
  } catch {
    return (theme.vars ?? theme).palette.primary;
  }
  /**
   * The text's lowest contrast across the mesh, which runs from `main` to
   * `dark`.
   *
   * @param text - The text colour.
   * @returns The contrast ratio.
   */
  const contrast = (text: string) =>
    Math.min(
      getContrastRatio(text, shades.main),
      getContrastRatio(text, shades.dark)
    );
  return {
    ...shades,
    contrastText: contrast(white) >= contrast(black) ? white : black,
  };
}

/**
 * Themed wrapper around MUI's `Button`, used as the root element for the
 * `PlateButton` component. Computes and applies the mesh background,
 * hover, disabled, and watermark-icon styles directly from `ownerState`
 * and the current theme.
 */
const PlateButtonRoot = styled(Button, {
  name: plateButtonName,
  slot: "root",
  /**
   * Keeps `ownerState` off the underlying `Button`.
   *
   * @param prop - Prop name being forwarded.
   * @returns `false` for `ownerState`, `true` otherwise.
   */
  shouldForwardProp: (prop) => prop !== "ownerState",
})<{ ownerState: PlateButtonOwnerState }>(({ theme, ownerState }) => {
  /** Mesh seed resolved by the component. */
  const { resolvedSeed: seed } = ownerState;
  /** Shades of the button's colour. */
  const color = getPlateColor(theme, ownerState.resolvedColor);

  return {
    position: "relative",
    aspectRatio: 3 / 2,
    overflow: "hidden",
    maxWidth: "100%",
    backgroundColor: color.light,
    ...getMesh(theme, [color.main, color.dark], seed),
    color: color.contrastText,
    justifyContent: "start",
    fontSize: "140%",
    transition: theme.transitions.create([
      "background-color",
      "background-image",
    ]),
    [theme.breakpoints.up("sm")]: {
      fontSize: "160%",
    },
    [theme.breakpoints.up("md")]: {
      fontSize: "180%",
    },
    [`&:hover`]: {
      ...getMesh(theme, [color.main, color.dark], seed),
      color: color.contrastText,
      backgroundColor: color.main,
    },
    [`& .${buttonClasses.icon}`]: {
      position: "absolute",
      bottom: "-50%",
      right: "-10%",
      opacity: 0.2,
      color: color.contrastText,
      width: "90%",
      [`& .${svgIconClasses.root}, .svg-inline--fa`]: {
        width: "100%",
        aspectRatio: 1,
        height: "unset",
      },
    },
    [`&.${buttonClasses.disabled}`]: {
      color: (theme.vars ?? theme).palette.action.disabled,
      backgroundColor: (theme.vars ?? theme).palette.action.disabledBackground,
      backgroundSize: "unset",
      backgroundPosition: "unset",
      backgroundImage: "unset",
    },
  };
});

/**
 * Renders a `Button` with a randomizable, colour-derived mesh background and
 * an optional large, faded watermark icon. While `loading`, a large progress
 * indicator named after the button replaces its content.
 */
export const PlateButton = forwardRef<HTMLButtonElement, PlateButtonProps>(
  function PlateButton(inProps, ref) {
    /** Props merged with theme default props for `plateButtonName`. */
    const props = useThemeProps({ props: inProps, name: plateButtonName });

    /** Seed used without a `seed` prop, picked once per mount. */
    // eslint-disable-next-line react/hook-use-state -- the seed never changes
    const [randomSeed] = useState(Math.random);
    /** Fallback id, so the loading indicator can be named after the button. */
    const fallbackId = useId();

    /** PlateButton-only props with defaults; `buttonProps` is forwarded to the `Button`. */
    const {
      seed = randomSeed,
      icon,
      color = "primary",
      className,
      classes: classesProp,
      ...buttonProps
    } = props;
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(plateButtonClasses, classesProp);
    /** The button's id while loading, which names the loading indicator. */
    const loadingId = buttonProps.id ?? fallbackId;

    /** Styling state passed to the styled slots. */
    const ownerState: PlateButtonOwnerState = {
      ...props,
      resolvedSeed: seed,
      resolvedColor: color,
    };

    return (
      <PlateButtonRoot
        {...buttonProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        id={buttonProps.loading ? loadingId : buttonProps.id}
        loadingIndicator={
          <CircularProgress
            aria-labelledby={loadingId}
            color="inherit"
            size={50}
          />
        }
        ownerState={ownerState}
        ref={ref}
        startIcon={icon}
        variant="contained"
      />
    );
  }
);

export default PlateButton;
