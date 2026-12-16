"use client";

import CancelIcon from "@mui/icons-material/Cancel";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";
import Alert, { AlertProps } from "@mui/material/Alert";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled, useTheme, useThemeProps } from "@mui/material/styles";
import Tooltip, { TooltipProps } from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  PropsWithChildren,
  ReactNode,
  Ref,
  useCallback,
  useState,
} from "react";

import { NotiContentOptions } from "../../contexts/notiContext";
import useNoti from "../../hooks/useNoti";
import { ExplicitOmit } from "../../types/utility";
import { mergeClasses } from "../../utils/classes";
import infoLabelClasses, {
  InfoLabelClasses,
  InfoLabelClassKey,
  infoLabelName,
} from "./infoLabelClasses";

/**
 * Slot for @see{@link InfoLabel}
 */
export interface InfoLabelSlots {
  /**
   * Button icon for in info severity
   */
  infoIcon?: ReactNode;
  /**
   * Cancel button icon for info severity
   */
  infoCancelIcon?: ReactNode;
  /**
   * Button icon for in success severity
   */
  successIcon?: ReactNode;
  /**
   * Cancel button icon for success severity
   */
  successCancelIcon?: ReactNode;
  /**
   * Button icon for in warning severity
   */
  warningIcon?: ReactNode;
  /**
   * Cancel button icon for warning severity
   */
  warningCancelIcon?: ReactNode;
  /**
   * Button icon for in error severity
   */
  errorIcon?: ReactNode;
  /**
   * Cancel button icon for error severity
   */
  errorCancelIcon?: ReactNode;
}

/**
 * Slot props for @see{@link InfoLabel}
 */
export interface InfoLabelSlotProps {
  /**
   * Props for the alert component. Only used if `variant` is `"alert"`
   */
  alert?: ExplicitOmit<AlertProps, "children" | "severity"> & {
    /**
     * The position to place the alert relative to the info item
     */
    position?: "above" | "below";
  };
  /**
   * Props for the noti system. Only used if `variant` is `"noti"`
   */
  noti?: Partial<NotiContentOptions>;
  /**
   * Props for the tooltip component. Only used if `variant` is `"tooltip"`
   */
  tooltip?: ExplicitOmit<TooltipProps, "title" | "open" | "children">;
}

/** Text of `InfoLabel`, for translation. */
export interface InfoLabelLabels {
  /** Accessible name of the info button while the info is hidden. */
  show: string;
  /** Accessible name of the info button while the info is shown. */
  hide: string;
}

/** Default text of `InfoLabel`. */
export const defaultInfoLabelLabels: InfoLabelLabels = {
  show: "Show information",
  hide: "Hide information",
};

/**
 * Info Label Props
 */
export interface InfoLabelProps {
  /**
   * Reference to the root element.
   */
  ref?: Ref<HTMLDivElement>;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<InfoLabelClasses>;
  /**
   * Show the label with disabled color scheme
   */
  disabled?: boolean;
  /**
   * The info message to fire
   */
  info: ReactNode;
  /**
   * Buttons shown before the info button, on the label's line, e.g. a
   * field's reset button; beside the content when there is no label.
   */
  actions?: ReactNode;
  /**
   * The label of the contained item
   */
  label?: ReactNode;
  /**
   * The severity of the info message
   * @default "info"
   */
  severity?: AlertProps["severity"];
  /**
   * Adds a left margin to the label. The margin is multiplied by the given
   * number
   */
  nested?: number;
  /**
   * The size of the container:
   * - small: means the label and info are on the same line allowing the child
   *    component to take up the full-width of the parent. Handy for multi-line
   *    text boxes
   * - medium: mean the label, child, and info are all on the same line
   * - undefined: determined by the size of the view port
   */
  size?: "small" | "medium";
  /**
   * Slots to use as replacement for pre-existing components in `InfoLabel`
   */
  slots?: InfoLabelSlots;
  /**
   * Props to pass to the different variations of the `InfoLabel`
   */
  slotProps?: InfoLabelSlotProps;
  /**
   * The InfoLabel variant to display:
   * - alert will show an alert component either above or below the info item
   *   containing the info message,
   * - noti will add a `noti` message. This requires the component to be a child
   *   of the `<NotiProvider />`,
   * - tooltip will show a tooltip above the info button containing the info
   *   message
   */
  variant?: "alert" | "noti" | "tooltip";
  /** Replaces the info button's names. */
  labels?: Partial<InfoLabelLabels>;
}

/**
 * A container for React components which provides a label and info button for
 * the passed in children.
 *
 * Relies on the Noti system to fire the notification
 */
function InfoLabel(inProps: PropsWithChildren<InfoLabelProps>) {
  /** Props merged with theme default props for `infoLabelName`. */
  const themedProps = useThemeProps({ props: inProps, name: infoLabelName });
  /** How the info message is shown; defaults to `"alert"`. */
  const variant = themedProps.variant ?? "alert";

  switch (variant) {
    case "alert":
      return <AlertWrapper {...themedProps} />;
    case "noti":
      return <NotiWrapper {...themedProps} />;
    case "tooltip":
      return <TooltipWrapper {...themedProps} />;
  }
}

export default InfoLabel;

/* ========================================================================== */
/*                                   STYLED                                   */
/* ========================================================================== */

/**
 * The owner state values to pass to the styled components
 */
interface InfoLabelOwnerState {
  /**
   * The disabled prop from the `InfoLabel` prop
   */
  disabled?: boolean;
  /**
   * The nested prop from the `InfoLabel` prop
   */
  nested?: number;
  /**
   * False if `info` is set to `null`
   */
  hasInfo?: boolean;
  /**
   * The position to place the alert relative to the info item
   */
  position?: NonNullable<
    NonNullable<InfoLabelLayoutProps["slotProps"]>["alert"]
  >["position"];
}

/**
 * The stack wrapped around the Alert variant
 */
const InfoLabelStack = styled(Stack, {
  name: infoLabelName,
  slot: "stack" satisfies InfoLabelClassKey,
})(() => ({}));

/**
 * The alert for the alert variant
 */
const InfoLabelAlert = styled(Alert, {
  name: infoLabelName,
  slot: "alert" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState }) => ({
  width: "100%",
  ...(ownerState.position === "below"
    ? {
        marginTop: "0.3rem",
      }
    : {
        marginBottom: "0.3rem",
      }),
}));

/**
 * THe info label root component
 */
const InfoLabelRoot = styled(Grid, {
  name: infoLabelName,
  slot: "root" satisfies InfoLabelClassKey,
})(() => ({
  alignItems: "center",
  gap: 1,
  justifyContent: "space-between",
}));

/**
 * Checks whether there is an info message to show; `0` counts as one.
 *
 * @param info - The info message.
 * @returns `false` for `null`, `undefined`, booleans and `""`.
 */
const hasInfo = (info: ReactNode) =>
  info !== null &&
  info !== undefined &&
  info !== "" &&
  typeof info !== "boolean";

/**
 * Info label text
 */
const InfoLabelText = styled(Grid, {
  name: infoLabelName,
  slot: "label" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState, theme }) => ({
  paddingLeft: theme.spacing(ownerState.nested ?? 0),
  color: ownerState.disabled
    ? (theme.vars ?? theme).palette.text.disabled
    : (theme.vars ?? theme).palette.text.primary,
}));

/**
 * Info label button container
 */
const InfoLabelButtonContainer = styled(Grid, {
  name: infoLabelName,
  slot: "info" satisfies InfoLabelClassKey,
})(() => ({ display: "flex", alignItems: "center" }));

/**
 * The container of the `actions`
 */
const InfoLabelActions = styled("div", {
  name: infoLabelName,
  slot: "actions" satisfies InfoLabelClassKey,
})(() => ({ display: "flex", alignItems: "center" }));

/**
 * The info label icon button
 */
const InfoLabelIconButton = styled(IconButton, {
  name: infoLabelName,
  slot: "button" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState }) => ({
  visibility: ownerState.hasInfo ? "visible" : "hidden",
}));

/**
 * Info label child container
 */
const InfoLabelChild = styled(Grid, {
  name: infoLabelName,
  slot: "child" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState, theme }) => ({
  paddingLeft: theme.spacing(ownerState.nested ?? 0),
}));

/**
 * Icon props
 */
type IconProps = Pick<InfoLabelProps, "severity"> & {
  /**
   * If the button is in a cancelled state
   */
  cancel?: boolean;
  /**
   * Icons to use as the replacements for the default icons
   */
  slots?: InfoLabelSlots;
};

/**
 * Icon for the different severities
 */
function Icon(props: IconProps) {
  if (props.cancel) {
    switch (props.severity) {
      case "error":
        return props.slots?.errorCancelIcon ?? <CancelIcon color="error" />;
      case "warning":
        return props.slots?.warningCancelIcon ?? <CancelIcon color="warning" />;
      case "success":
        return props.slots?.successCancelIcon ?? <CancelIcon color="success" />;
      case "info":
      default:
        return props.slots?.infoCancelIcon ?? <CancelIcon color="info" />;
    }
  } else {
    switch (props.severity) {
      case "error":
        return props.slots?.errorIcon ?? <ErrorIcon color="error" />;
      case "warning":
        return props.slots?.warningIcon ?? <WarningIcon color="warning" />;
      case "success":
        return props.slots?.successIcon ?? <CheckCircleIcon color="success" />;
      case "info":
      default:
        return props.slots?.infoIcon ?? <InfoIcon color="info" />;
    }
  }
}

/* ========================================================================== */
/*                                   WRAPPER                                  */
/* ========================================================================== */

/**
 * An info label that shows a noti message as the info message
 * @requires noti - This component must be a child of the <NotiProvider />
 */
function NotiWrapper(props: PropsWithChildren<InfoLabelProps>) {
  /** Reference to the root element. */
  const { ref } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(infoLabelClasses, props.classes);
  /** The info button's names, with the consumer's replacements. */
  const labels = { ...defaultInfoLabelLabels, ...props.labels };
  /** Props used to build the notification and its button icon. */
  const { info, severity, slotProps, slots } = props;
  /** Queues a notification on the surrounding `NotiProvider`. */
  const { addNoti } = useNoti();

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => {
    addNoti(info ?? "", {
      ...slotProps?.noti,
      variant: severity ?? "info",
    });
  }, [addNoti, info, severity, slotProps?.noti]);

  return (
    <InfoLabelLayout
      ref={ref}
      {...props}
      infoButton={
        <InfoLabelIconButton
          aria-label={labels.show}
          className={classes.button}
          onClick={handleClick}
          ownerState={{ hasInfo: hasInfo(props.info) }}
        >
          <Icon severity={props.severity} slots={slots} />
        </InfoLabelIconButton>
      }
    />
  );
}

/**
 * An info label that shows an alert as the info message
 */
function AlertWrapper(props: PropsWithChildren<InfoLabelProps>) {
  /** Reference to the root element. */
  const { ref } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(infoLabelClasses, props.classes);
  /** The info button's names, with the consumer's replacements. */
  const labels = { ...defaultInfoLabelLabels, ...props.labels };
  /** Whether the info alert is expanded. */
  const [open, setOpen] = useState<boolean>(false);

  /** Nesting level, used to indent the alert. */
  const nested = props.nested ?? 0;
  /** Alert placement relative to the label; the rest is forwarded to the `Alert`. */
  const { position = "above", ...alertProps } = props.slotProps?.alert ?? {
    sx: {},
  };

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => setOpen((prev) => !prev), []);

  return (
    <InfoLabelStack
      className={classes.stack}
      direction={position === "above" ? "column" : "column-reverse"}
    >
      <Collapse in={open} sx={{ ml: nested }}>
        <InfoLabelAlert
          className={classes.alert}
          {...alertProps}
          ownerState={{ position }}
          severity={props.severity ?? "info"}
        >
          {props.info}
        </InfoLabelAlert>
      </Collapse>
      <InfoLabelLayout
        ref={ref}
        {...props}
        infoButton={
          <InfoLabelIconButton
            aria-expanded={open}
            aria-label={open ? labels.hide : labels.show}
            className={classes.button}
            onClick={handleClick}
            ownerState={{ hasInfo: hasInfo(props.info) }}
          >
            <Icon cancel={open} severity={props.severity} slots={props.slots} />
          </InfoLabelIconButton>
        }
      />
    </InfoLabelStack>
  );
}

/**
 * An info label that shows a tooltip as the info message
 */
function TooltipWrapper(props: PropsWithChildren<InfoLabelProps>) {
  /** Reference to the root element. */
  const { ref } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(infoLabelClasses, props.classes);
  /** The info button's names, with the consumer's replacements. */
  const labels = { ...defaultInfoLabelLabels, ...props.labels };
  /** Whether the info tooltip is shown. */
  const [open, setOpen] = useState<boolean>(false);

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => setOpen((prev) => !prev), []);

  /** Caller's props for the tooltip popup slot, merged with the severity colours. */
  const tooltipSlotProps = props.slotProps?.tooltip?.slotProps?.tooltip;

  return (
    <InfoLabelLayout
      ref={ref}
      {...props}
      infoButton={
        <ClickAwayListener onClickAway={() => setOpen(false)}>
          <Tooltip
            // Describes the button by the info, as its aria-label names it.
            describeChild
            open={open}
            title={props.info}
            {...props.slotProps?.tooltip}
            onClose={(event) => {
              props.slotProps?.tooltip?.onClose?.(event);
              // Opened by click, so moving the pointer away keeps it open.
              if (event.type !== "mouseleave") setOpen(false);
            }}
            slotProps={{
              ...props.slotProps?.tooltip?.slotProps,
              /**
               * Resolves the caller's tooltip slot props and appends their `sx`
               * after the severity colours.
               *
               * @param ownerState - Tooltip owner state, for callback slot props.
               * @returns The merged tooltip slot props.
               */
              tooltip: (ownerState) => {
                /** Caller's tooltip slot props for this owner state. */
                const resolved =
                  typeof tooltipSlotProps === "function"
                    ? tooltipSlotProps(ownerState)
                    : tooltipSlotProps;
                return {
                  ...resolved,
                  sx: [
                    {
                      /**
                       * Tooltip background from the severity's main colour.
                       *
                       * @param theme - Active MUI theme.
                       * @returns The colour.
                       */
                      backgroundColor: (theme) =>
                        (theme.vars ?? theme).palette[props.severity ?? "info"]
                          .main,
                      /**
                       * Tooltip text colour from the severity's contrast text.
                       *
                       * @param theme - Active MUI theme.
                       * @returns The colour.
                       */
                      color: (theme) =>
                        (theme.vars ?? theme).palette[props.severity ?? "info"]
                          .contrastText,
                    },
                    ...(Array.isArray(resolved?.sx)
                      ? resolved.sx
                      : [resolved?.sx]),
                  ],
                };
              },
            }}
          >
            <InfoLabelIconButton
              aria-expanded={open}
              aria-label={open ? labels.hide : labels.show}
              className={classes.button}
              onClick={handleClick}
              ownerState={{ hasInfo: hasInfo(props.info) }}
            >
              <Icon
                cancel={open}
                severity={props.severity}
                slots={props.slots}
              />
            </InfoLabelIconButton>
          </Tooltip>
        </ClickAwayListener>
      }
    />
  );
}

/* ========================================================================== */
/*                                   LAYOUT                                   */
/* ========================================================================== */

/**
 * Props for the Info Label structure
 */
interface InfoLabelLayoutProps extends InfoLabelProps {
  /**
   * THe info button to advertise to the user
   */
  infoButton: ReactNode;
}

/**
 * The flexible structure for the InfoLabel component. Adaptable to nesting and
 * various screen sizes
 */
function InfoLabelLayout(props: PropsWithChildren<InfoLabelLayoutProps>) {
  /** Reference to the root element. */
  const { ref } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(infoLabelClasses, props.classes);
  /** Active theme, used to build the breakpoint media query. */
  const theme = useTheme();
  /** Whether the viewport is below `md`; picks the default size. */
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));

  /** Explicit `size`, or one derived from the viewport width. */
  const size: NonNullable<InfoLabelProps["size"]> =
    props.size ?? (isSmall ? "small" : "medium");

  /** Nesting level, used to indent the label. */
  const nested = props.nested ?? 0;
  /** The actions and the info button, when there are any. */
  const buttons = (Boolean(props.actions) || hasInfo(props.info)) && (
    <InfoLabelButtonContainer className={classes.info} size="auto">
      {Boolean(props.actions) && (
        <InfoLabelActions className={classes.actions}>
          {props.actions}
        </InfoLabelActions>
      )}
      {hasInfo(props.info) && props.infoButton}
    </InfoLabelButtonContainer>
  );

  return (
    <InfoLabelRoot
      className={[
        classes.root,
        size === "small" ? classes.small : classes.medium,
        props.disabled ? classes.disabled : "",
      ].join(" ")}
      container
      ref={ref}
    >
      {size === "small" && props.label && (
        <>
          <InfoLabelRoot container size={12}>
            <InfoLabelText
              className={classes.label}
              ownerState={{ disabled: props.disabled, nested }}
              size="grow"
            >
              {props.label}
            </InfoLabelText>
            {buttons}
          </InfoLabelRoot>
          <InfoLabelChild
            className={classes.child}
            ownerState={{ nested }}
            size={12}
          >
            {props.children}
          </InfoLabelChild>
        </>
      )}
      {size === "small" && !props.label && (
        <>
          <InfoLabelChild
            className={classes.child}
            ownerState={{ nested }}
            size="grow"
          >
            {props.children}
          </InfoLabelChild>
          {buttons}
        </>
      )}
      {size === "medium" && (
        <>
          {props.label && (
            <InfoLabelText
              className={classes.label}
              ownerState={{ disabled: props.disabled, nested }}
              size={{ xs: 9, md: 3 }}
            >
              {props.label}
            </InfoLabelText>
          )}
          <InfoLabelChild
            className={classes.child}
            ownerState={{ nested: props.label ? 0 : nested }}
            size="grow"
          >
            {props.children}
          </InfoLabelChild>
          {buttons}
        </>
      )}
    </InfoLabelRoot>
  );
}
