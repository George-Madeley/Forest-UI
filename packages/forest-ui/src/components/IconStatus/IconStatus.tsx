"use client";

import Grid, { GridProps } from "@mui/material/Grid";
import {
  styled,
  SxProps,
  Theme,
  useTheme,
  useThemeProps,
} from "@mui/material/styles";
import { SvgIconOwnProps } from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { forwardRef, HTMLAttributes, ReactNode } from "react";

import { ExplicitExtract } from "../../types/utility";
import { mergeClasses } from "../../utils/classes";
import iconStatusClasses, {
  IconStatusClasses,
  iconStatusName,
} from "./iconStatusClasses";

/**
 * Palette colours `IconStatus` maps to a theme colour and a `color*` class.
 */
export type IconStatusPaletteColor = ExplicitExtract<
  SvgIconOwnProps["color"],
  "success" | "warning" | "error" | "disabled"
>;

/**
 * Icon Status Row Props. Other attributes, such as `className` and `data-*`,
 * are passed to the root element.
 */
export interface IconStatusProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "color" | "children"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<IconStatusClasses>;
  /**
   * Status heading. If a sting, number, or boolean is used, `IconStatus` wraps
   * the heading an formats the text accordingly.
   */
  heading: ReactNode;
  /**
   * Icon colour: a palette colour, or any CSS colour, such as `"#1976d2"` or
   * `"oklch(70% 0.1 200)"`. A CSS colour adds no `color*` class.
   */
  color: IconStatusPaletteColor | (string & {});
  /**
   * Caption under or beside the heading. An array renders each entry on its
   * own line, e.g. `["Last seen 5 minutes ago", "Battery 80%"]`, and aligns
   * the icon with the heading instead of centring it.
   */
  caption?: ReactNode;
  /**
   * If true, disables the inbuilt caption styling
   */
  disableCaptionStyling?: boolean;
  /**
   * Icon to render.
   * @requires the `color` prop to be undefined for the given `color` prop to be
   * applied to the icon.
   */
  icon: ReactNode;
  /**
   * The size of the icon container.
   * @default "auto"
   */
  iconSize?: GridProps["size"];
  /**
   * Dictates the position of the icon.
   * @default "start"
   * It should be noted that `"center"` is only applied whe the size is
   * `"medium"`. When the size is `"small"` and `iconPosition` is `"center"`,
   * `iconPosition` will go back to its default
   */
  iconPosition?: "start" | "center" | "end";
  /**
   * If true, the heading, caption, and Icon, will be rendered in a disabled
   * style
   */
  disabled?: boolean;
  /**
   * If true, the heading will no longer be wrapped and instead use an ellipses
   * when the context overflows
   * @requires `heading` to be set to either a string, number, or boolean`
   */
  disableWrap?: boolean;
  /**
   * The size of the container:
   * - small: means the heading the heading and caption are in a column
   * - medium: means the heading the heading and caption are in a row
   * - undefined: determined by the size of the view port
   */
  size?: "small" | "medium";
  /**
   * The system prop that allows defining system overrides as well as
   * additional CSS styles, applied to the root.
   */
  sx?: SxProps<Theme>;
}

/**
 * Styling state shared with the `IconStatus` styled slots.
 */
interface IconStatusOwnerState extends IconStatusProps {
  /**
   * Whether the resolved size is `"medium"` (heading and caption in a row).
   */
  isMedium: boolean;
  /**
   * Whether the caption has more than one line.
   */
  isMultiline: boolean;
}

/**
 * Get the icon color
 * @param theme - The MUI theme to get the color from
 * @param ownerState - The owner state.
 * @returns The color to style the icon
 */
function getIconColor(theme: Theme, ownerState: IconStatusOwnerState) {
  if (ownerState.disabled) return theme.palette.action.disabled;
  switch (ownerState.color) {
    case "error":
      return theme.palette.error.main;
    case "success":
      return theme.palette.success.main;
    case "warning":
      return theme.palette.warning.main;
    case "disabled":
      return theme.palette.action.disabled;
    default:
      return ownerState.color;
  }
}

/**
 * Get the root class for a palette colour.
 * @param color - The `color` prop.
 * @param classes - The component's classes.
 * @returns The `color*` class, or `undefined` for a CSS colour.
 */
function getColorClass(
  color: IconStatusProps["color"],
  classes: IconStatusClasses
) {
  switch (color) {
    case "success":
      return classes.colorSuccess;
    case "warning":
      return classes.colorWarning;
    case "error":
      return classes.colorError;
    case "disabled":
      return classes.colorDisabled;
    default:
      return undefined;
  }
}

/**
 * Icon Status root component
 */
const IconStatusRoot = styled(Grid, {
  name: iconStatusName,
  slot: "root",
})<{ ownerState: IconStatusOwnerState }>(({ ownerState }) => ({
  alignItems:
    ownerState.isMedium && !ownerState.isMultiline ? "center" : "start",
  flexDirection: ownerState.iconPosition === "end" ? "row-reverse" : "row",
  overflow: "hidden",
  width: "100%",
}));

/**
 * Icon Status icon container component
 */
const IconStatusIcon = styled(Grid, {
  name: iconStatusName,
  slot: "icon",
})<{ ownerState: IconStatusOwnerState }>(({ ownerState, theme }) => ({
  alignItems:
    ownerState.isMedium && !ownerState.isMultiline ? "center" : "start",
  justifyContent: "center",
  ["& > *"]: {
    color: getIconColor(theme, ownerState),
  },
}));

/**
 * Icon Status content container component
 */
const IconStatusContent = styled(Grid, {
  name: iconStatusName,
  slot: "content",
})<{ ownerState: IconStatusOwnerState }>(({ ownerState, theme }) => ({
  alignItems: "start",
  flexDirection: ownerState.isMedium ? "row" : "column",
  fontSize: "0.9rem",
  color: theme.palette.text.secondary,
}));

/**
 * Icon Status heading container component
 */
const IconStatusHeading = styled(Grid, {
  name: iconStatusName,
  slot: "heading",
})<{ ownerState: IconStatusOwnerState }>(() => ({}));

/**
 * Icon Status caption component
 */
const IconStatusCaption = styled(Grid, {
  name: iconStatusName,
  slot: "caption",
})<{ ownerState: IconStatusOwnerState }>(() => ({
  display: "flex",
  flexDirection: "column",
}));

/**
 * Renders a status element with an accommodating icon and caption
 */
const IconStatus = forwardRef<HTMLDivElement, IconStatusProps>(
  function IconStatus(inProps, ref) {
    /** Props merged with theme default props for `ForestIconStatus`. */
    const props = useThemeProps({ props: inProps, name: "ForestIconStatus" });

    /** Active theme, used to build the breakpoint media query. */
    const theme = useTheme();
    /** Whether the viewport is below `sm`; picks the default size. */
    const isXSmall = useMediaQuery(theme.breakpoints.down("sm"));

    /* eslint-disable @typescript-eslint/no-unused-vars -- kept off the root */
    /** Root attributes; the named props are read from `props` below. */
    const {
      heading,
      color,
      caption: captionProp,
      disableCaptionStyling,
      icon,
      iconSize,
      iconPosition,
      disabled,
      disableWrap,
      size: sizeProp,
      className,
      classes: classesProp,
      sx,
      ...rootProps
    } = props;
    /* eslint-enable @typescript-eslint/no-unused-vars */
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(iconStatusClasses, classesProp);

    /** `caption` normalised to an array of lines; `0` is a valid caption. */
    const caption =
      props.caption === null ||
      props.caption === undefined ||
      props.caption === "" ||
      typeof props.caption === "boolean"
        ? []
        : Array.isArray(props.caption)
          ? props.caption
          : [props.caption];

    /** Explicit `size`, or one derived from the viewport width. */
    const size: NonNullable<IconStatusProps["size"]> =
      props.size ?? (isXSmall ? "small" : "medium");
    /** Whether heading and caption are laid out in a row. */
    const isMedium = size === "medium";

    /** Styling state passed to the styled slots. */
    const ownerState = {
      ...props,
      isMedium,
      isMultiline: caption.length > 1,
    };

    /** Icon slot, placed beside or between the heading and caption by `iconPosition`. */
    const iconContainer = props.icon ? (
      <IconStatusIcon
        className={classes.icon}
        container
        ownerState={ownerState}
        size={props.iconSize ?? "auto"}
      >
        {props.icon}
      </IconStatusIcon>
    ) : null;

    return (
      <IconStatusRoot
        {...rootProps}
        className={[
          classes.root,
          props.disabled ? classes.disabled : "",
          isMedium ? classes.medium : classes.small,
          caption.length > 1 && classes.multiline,
          getColorClass(props.color, classes),
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        container
        ownerState={ownerState}
        ref={ref}
        spacing={1}
        sx={sx}
      >
        {(props.iconPosition !== "center" || !isMedium) && iconContainer}
        <IconStatusContent
          className={classes.content}
          columns={12}
          container
          ownerState={ownerState}
          size="grow"
        >
          <IconStatusHeading
            className={classes.heading}
            ownerState={ownerState}
            size={{ xs: isMedium ? 6 : 12, sm: 6, lg: 4 }}
          >
            {typeof props.heading === "string" ||
            typeof props.heading === "number" ||
            typeof props.heading === "boolean" ? (
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
                noWrap={props.disableWrap}
                sx={{
                  minWidth: "fit-content",
                }}
              >
                {typeof props.heading === "boolean"
                  ? String(props.heading)
                  : props.heading}
              </Typography>
            ) : (
              props.heading
            )}
          </IconStatusHeading>
          {props.iconPosition === "center" && isMedium && iconContainer}
          <IconStatusCaption
            className={classes.caption}
            ownerState={ownerState}
            size={isMedium ? "grow" : 12}
          >
            {caption.map((line, index) =>
              props.disableCaptionStyling ? (
                line
              ) : (
                <Typography
                  color={props.disabled ? "textDisabled" : "textSecondary"}
                  key={index}
                  sx={{
                    userSelect: "all",
                    fontSize: "0.875rem",
                    fontWeight: "light",
                  }}
                >
                  {line}
                </Typography>
              )
            )}
          </IconStatusCaption>
        </IconStatusContent>
      </IconStatusRoot>
    );
  }
);

export default IconStatus;
