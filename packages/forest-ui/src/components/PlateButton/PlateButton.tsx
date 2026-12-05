"use client";

import Button, { buttonClasses, ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { styled, useThemeProps } from "@mui/material/styles";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { forwardRef, useId, useState } from "react";

import getMesh from "../../styles/getMesh";
import plateButtonClasses, { plateButtonName } from "./plateButtonClasses";

/**
 * Plate button props.
 *
 * Extends {@link ButtonProps} (minus `color`, `startIcon`, `endIcon`, which
 * are replaced or restricted) with a randomizable mesh background.
 */
export interface PlateButtonProps extends Omit<
  ButtonProps,
  "color" | "startIcon" | "endIcon"
> {
  /**
   * Seed for the background mesh. If undefined, a random seed is picked once
   * per mount, so the mesh stays the same across re-renders. Any number
   * works; see {@link getMesh}.
   */
  seed?: number;
  /**
   * The palette color used to generate the button's mesh background,
   * content, and hover/disabled states.
   * @default "primary"
   */
  color?: Exclude<ButtonProps["color"], "inherit">;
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
   * Resolved palette color, always defined (`"primary"` by default).
   */
  resolvedColor: NonNullable<PlateButtonProps["color"]>;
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
  /** Palette colour and mesh seed resolved by the component. */
  const { resolvedColor: color, resolvedSeed: seed } = ownerState;

  return {
    position: "relative",
    aspectRatio: 3 / 2,
    overflow: "hidden",
    maxWidth: "100%",
    backgroundColor: (theme.vars ?? theme).palette[color].light,
    ...getMesh(
      theme,
      [
        (theme.vars ?? theme).palette[color].main,
        (theme.vars ?? theme).palette[color].dark,
      ],
      seed
    ),
    color: (theme.vars ?? theme).palette[color].contrastText,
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
      ...getMesh(
        theme,
        [
          (theme.vars ?? theme).palette[color].main,
          (theme.vars ?? theme).palette[color].dark,
        ],
        seed
      ),
      color: (theme.vars ?? theme).palette[color].contrastText,
      backgroundColor: (theme.vars ?? theme).palette[color].main,
    },
    [`& .${buttonClasses.icon}`]: {
      position: "absolute",
      bottom: "-50%",
      right: "-10%",
      opacity: 0.2,
      color: (theme.vars ?? theme).palette[color].contrastText,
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
      ...buttonProps
    } = props;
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
        className={[plateButtonClasses.root, className]
          .filter(Boolean)
          .join(" ")}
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
