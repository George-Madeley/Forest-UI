"use client";

import Button, { ButtonProps } from "@mui/material/Button";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { Breakpoint, useTheme } from "@mui/material/styles";
import Tooltip, { TooltipProps } from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";

/**
 * Responsive Button Props
 */
type ResponsiveButtonProps = Pick<
  Omit<ButtonProps, "children">,
  Extract<keyof Omit<ButtonProps, "children">, keyof IconButtonProps>
> & {
  /**
   * The icon to render as the button `startIcon` and as the Icon Buttons icon
   */
  icon: ButtonProps["startIcon"];
  /**
   * The breakpoint to switch between the Icon Button and the button
   */
  breakpoint: Breakpoint;
  /**
   * The child for the Button and the title for the tooltip for the IconButton
   */
  children: string;
  /**
   * Props to pass to the the Tooltip component
   */
  tooltipProps?: Omit<TooltipProps, "title" | "children">;
};

/**
 * A button that combines MUI Button and Icon Button into one responsive
 * component. When the app is smaller than the defined breakpoint, the icon
 * button will be rendered, else the button will be rendered.
 */
export default function ResponsiveButton(props: ResponsiveButtonProps) {
  const { icon, breakpoint, children, tooltipProps, ...buttonProps } = props;

  const theme = useTheme();
  const isLarge = useMediaQuery(theme.breakpoints.up(breakpoint));

  if (isLarge) {
    return (
      <Button {...buttonProps} startIcon={icon}>
        {children}
      </Button>
    );
  } else {
    return (
      <Tooltip {...tooltipProps} title={children}>
        <span>
          <IconButton {...buttonProps}>{icon}</IconButton>
        </span>
      </Tooltip>
    );
  }
}
