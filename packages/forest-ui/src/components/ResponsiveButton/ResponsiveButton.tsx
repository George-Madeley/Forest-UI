"use client";

import Button, { buttonClasses, ButtonProps } from "@mui/material/Button";
import {
  Breakpoint,
  styled,
  useTheme,
  useThemeProps,
} from "@mui/material/styles";
import Tooltip, { TooltipProps } from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import { forwardRef } from "react";

import { mergeClasses } from "../../utils/classes";
import responsiveButtonClasses, {
  ResponsiveButtonClasses,
  responsiveButtonName,
} from "./responsiveButtonClasses";

/**
 * Slot props accepted by `ResponsiveButton`.
 */
export interface ResponsiveButtonSlotProps {
  /**
   * Props to pass to the Tooltip component rendered when the button is
   * collapsed into an icon button.
   */
  tooltip?: Omit<TooltipProps, "title" | "children">;
}

/**
 * Responsive Button Props.
 */
export type ResponsiveButtonProps = Omit<
  ButtonProps,
  "startIcon" | "endIcon" | "classes"
> & {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ResponsiveButtonClasses>;
  /**
   * The icon to render as the `Button`'s `startIcon` when expanded, and as
   * the sole content of the button when collapsed into an icon button.
   */
  icon: ButtonProps["startIcon"];
  /**
   * The breakpoint at which the component switches between the icon-only
   * button and the full labelled button.
   */
  breakpoint: Breakpoint;
  /**
   * The label shown on the expanded button, and used as the `Tooltip` title
   * when the button is collapsed into an icon button.
   */
  title: string;
  /**
   * Draws the button in the theme's primary text colour instead of `color`,
   * for actions that shouldn't stand out. The outlined variant's border uses
   * the divider colour, and the contained variant fills with the theme's
   * selected-action colour. Follows the colour scheme, so it works in dark mode.
   *
   * @defaultValue false
   */
  neutral?: boolean;
  /**
   * Props forwarded to the internal slots.
   */
  slotProps?: ResponsiveButtonSlotProps;
};

/**
 * Owner state used to style the themed `ResponsiveButton` slots.
 */
interface ResponsiveButtonOwnerState extends ResponsiveButtonProps {
  /**
   * True when the viewport is at or above `breakpoint`, meaning the full
   * labelled button is rendered instead of the collapsed icon button.
   */
  isLarge: boolean;
}

/**
 * Styled `Button` used for both the expanded and collapsed (icon-only)
 * states of `ResponsiveButton`.
 */
const ResponsiveButtonRoot = styled(Button, {
  name: responsiveButtonName,
  slot: "root",
})<{ ownerState: ResponsiveButtonOwnerState }>(({ ownerState, theme }) => ({
  ...(!ownerState.isLarge && {
    padding: "5px",
    minWidth: "unset",
    aspectRatio: 1,
  }),
  ...(ownerState.neutral && {
    color: (theme.vars ?? theme).palette.text.primary,
    "&:hover": {
      backgroundColor: (theme.vars ?? theme).palette.action.hover,
    },
    // Class selectors also catch a variant set in the theme's defaultProps.
    [`&.${buttonClasses.outlined}`]: {
      borderColor: (theme.vars ?? theme).palette.divider,
      "&:hover": { borderColor: (theme.vars ?? theme).palette.text.primary },
    },
    [`&.${buttonClasses.contained}`]: {
      backgroundColor: (theme.vars ?? theme).palette.action.selected,
      "&:hover": {
        backgroundColor: (theme.vars ?? theme).palette.action.focus,
      },
    },
  }),
}));

/**
 * Styled `Tooltip` wrapping the collapsed icon button.
 */
const ResponsiveButtonTooltip = styled(Tooltip, {
  name: responsiveButtonName,
  slot: "tooltip",
})<{ ownerState: ResponsiveButtonOwnerState }>(() => ({}));

/**
 * A button that combines MUI `Button` and an icon-only `Button` into one
 * responsive component. When the viewport is smaller than the given
 * `breakpoint`, an icon-only button wrapped in a `Tooltip` is rendered;
 * otherwise the full labelled `Button` is rendered.
 *
 * @param inProps - The component props.
 * @returns The responsive button element.
 */
export const ResponsiveButton = forwardRef<
  HTMLButtonElement,
  ResponsiveButtonProps
>(function ResponsiveButton(inProps, ref) {
  /** Props merged with theme default props for `responsiveButtonName`. */
  const props = useThemeProps({
    props: inProps,
    name: responsiveButtonName,
  });

  /** ResponsiveButton-only props; `buttonProps` is forwarded to the `Button`. */
  const {
    icon,
    breakpoint,
    children,
    title,
    neutral,
    slotProps,
    className,
    classes: classesProp,
    ...buttonProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(responsiveButtonClasses, classesProp);

  /** Active theme, used to build the breakpoint media query. */
  const theme = useTheme();
  /** Whether the viewport is at or above `breakpoint`, showing the labelled button. */
  const isLarge = useMediaQuery(theme.breakpoints.up(breakpoint));

  /** Styling state passed to the styled slots. */
  const ownerState: ResponsiveButtonOwnerState = { ...props, isLarge };

  if (isLarge) {
    return (
      <ResponsiveButtonRoot
        {...buttonProps}
        className={[classes.root, neutral && classes.neutral, className]
          .filter(Boolean)
          .join(" ")}
        ownerState={ownerState}
        ref={ref}
        startIcon={icon}
      >
        {title}
        {children}
      </ResponsiveButtonRoot>
    );
  }

  /** The consumer's slot props of the tooltip's own slots. */
  const tooltipSlots = slotProps?.tooltip?.slotProps;
  /** The consumer's props for the tooltip popup, when given as an object. */
  const popupProps =
    typeof tooltipSlots?.tooltip === "object"
      ? tooltipSlots.tooltip
      : undefined;

  return (
    <ResponsiveButtonTooltip
      {...slotProps?.tooltip}
      ownerState={ownerState}
      slotProps={{
        ...tooltipSlots,
        tooltip:
          typeof tooltipSlots?.tooltip === "function"
            ? tooltipSlots.tooltip
            : {
                ...popupProps,
                className: [classes.tooltip, popupProps?.className]
                  .filter(Boolean)
                  .join(" "),
              },
      }}
      title={title}
    >
      <span>
        <ResponsiveButtonRoot
          {...buttonProps}
          aria-label={buttonProps["aria-label"] ?? title}
          className={[
            classes.root,
            classes.icon,
            neutral && classes.neutral,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          ownerState={ownerState}
          ref={ref}
        >
          {icon}
          {children}
        </ResponsiveButtonRoot>
      </span>
    </ResponsiveButtonTooltip>
  );
});

export default ResponsiveButton;
