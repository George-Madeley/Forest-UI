import Button, { ButtonProps } from "@mui/material/Button";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { Breakpoint, useTheme } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";

/**
 * Responsive Button Props
 */
type ResponsiveButtonProps = Pick<
  ButtonProps,
  Extract<keyof ButtonProps, keyof IconButtonProps>
> & {
  /**
   * The text to use for the button. Will also be used for the tooltip text on
   * the icon button
   */
  title: string;
  /**
   * The icon to render as the button `startIcon` and as the Icon Buttons icon
   */
  icon: ButtonProps["startIcon"];
  /**
   * The breakpoint to switch between the Icon Button and the button
   */
  breakpoint: Breakpoint;
};

/**
 * A button that combines MUI Button and Icon Button into one responsive
 * component. When the app is smaller than the defined breakpoint, the icon
 * button will be rendered, else the button will be rendered.
 */
export default function ResponsiveButton(props: ResponsiveButtonProps) {
  const theme = useTheme();
  const isLarge = useMediaQuery(theme.breakpoints.up(props.breakpoint));

  if (isLarge) {
    return (
      <Button {...props} startIcon={props.icon} variant="contained">
        {props.title}
        {props.children}
      </Button>
    );
  } else {
    return (
      <Tooltip placement="top-start" title={props.title}>
        <span>
          <IconButton {...props}>
            {props.icon}
            {props.children}
          </IconButton>
        </span>
      </Tooltip>
    );
  }
}
