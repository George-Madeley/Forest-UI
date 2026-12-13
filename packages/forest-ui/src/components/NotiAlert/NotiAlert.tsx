"use client";

import CloseIcon from "@mui/icons-material/Close";
import Alert, { AlertColor } from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled, useThemeProps } from "@mui/material/styles";
import {
  forwardRef,
  HTMLAttributes,
  ReactNode,
  useCallback,
  useContext,
} from "react";

import notiContext, {
  NotiAction,
  NotiKey,
  NotiVariant,
} from "../../contexts/notiContext";
import { mergeClasses } from "../../utils/classes";
import notiAlertClasses, {
  NotiAlertClasses,
  notiAlertName,
} from "./notiAlertClasses";

/**
 * Notification alert props. Other props go to the root element.
 */
export interface NotiAlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "role"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<NotiAlertClasses>;
  /**
   * Key of the notification, passed to `action` and `onClose`.
   */
  notiKey: NotiKey;
  /**
   * The notification's message.
   */
  message: ReactNode;
  /**
   * The severity of the notification. Errors are announced at once
   * (`role="alert"`), the others politely (`role="status"`).
   * @default "info"
   */
  variant?: NotiVariant;
  /**
   * Shown beside the dismiss button.
   */
  action?: NotiAction;
  /**
   * Called with `notiKey` when the dismiss button is pressed.
   * @default closes the notification on the surrounding `NotiProvider`
   */
  onClose?: (key: NotiKey) => void;
}

/** The built-in variants, which are also `Alert` severities. */
const severities: ReadonlySet<string> = new Set([
  "success",
  "error",
  "warning",
  "info",
]);

/**
 * Whether a variant is one of the built-in ones.
 *
 * @param variant - The variant.
 * @returns True for an `Alert` severity.
 */
function isSeverity(variant: string): variant is AlertColor {
  return severities.has(variant);
}

/**
 * The `Alert` severity, which sets the colour and icon, of a notification
 * variant: the variant itself if it is built in, else `info`.
 *
 * @param variant - The notification's variant.
 * @returns The severity to show it with.
 */
export function getNotiSeverity(variant: NotiVariant | undefined): AlertColor {
  return variant !== undefined && isSeverity(variant) ? variant : "info";
}

/**
 * Themed root element of the `NotiAlert` component.
 */
const NotiAlertRoot = styled("div", {
  name: notiAlertName,
  slot: "root",
})({
  display: "flex",
  width: "20rem",
  maxWidth: "100%",
});

/**
 * Themed wrapper around MUI's `Alert`, used to render the notification
 * message, severity styling, and action area.
 */
const NotiAlertContent = styled(Alert, {
  name: notiAlertName,
  slot: "content",
})({
  width: "100%",
});

/**
 * Themed wrapper around MUI's `Stack`, used to lay out the notification's
 * action alongside the dismiss button.
 */
const NotiAlertActions = styled(Stack, {
  name: notiAlertName,
  slot: "actions",
})({});

/**
 * Themed wrapper around MUI's `IconButton`, used as the dismiss ("close")
 * control for the notification.
 */
const NotiAlertCloseButton = styled(IconButton, {
  name: notiAlertName,
  slot: "closeButton",
})({});

/**
 * A notification rendered as a themed MUI `Alert`, with an optional action
 * and a dismiss button. `NotiProvider` renders one for each notification.
 * The dismiss button only shows when there is something to close: an
 * `onClose`, or a surrounding `NotiProvider`.
 */
const NotiAlert = forwardRef<HTMLDivElement, NotiAlertProps>(
  function NotiAlert(inProps, ref) {
    /** Props merged with theme default props for `notiAlertName`. */
    const props = useThemeProps({ props: inProps, name: notiAlertName });
    /** The notification's props; the rest go to the root element. */
    const {
      action,
      className,
      classes: classesProp,
      message,
      notiKey,
      onClose,
      variant = "info",
      ...rootProps
    } = props;
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(notiAlertClasses, classesProp);

    /** Closes the notification on the surrounding provider, if any. */
    const closeNoti = useContext(notiContext)?.closeNoti;
    /** What the dismiss button calls; without one, there is no button. */
    const close = onClose ?? closeNoti;

    /**
     * Dismisses the notification when the close button is pressed.
     */
    const handleDismiss = useCallback(() => {
      close?.(notiKey);
    }, [close, notiKey]);

    return (
      <NotiAlertRoot
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        ref={ref}
      >
        <NotiAlertContent
          action={
            <NotiAlertActions
              className={classes.actions}
              direction="row"
              // Pressing an action or dismissing isn't a click on the notification.
              onClick={(event) => event.stopPropagation()}
              spacing={1}
            >
              {typeof action === "function" ? action(notiKey) : action}
              {close && (
                <NotiAlertCloseButton
                  aria-label="Dismiss notification"
                  className={classes.closeButton}
                  color="inherit"
                  onClick={handleDismiss}
                  size="small"
                >
                  <CloseIcon />
                </NotiAlertCloseButton>
              )}
            </NotiAlertActions>
          }
          className={classes.content}
          role={variant === "error" ? "alert" : "status"}
          severity={getNotiSeverity(variant)}
        >
          {message}
        </NotiAlertContent>
      </NotiAlertRoot>
    );
  }
);

export default NotiAlert;
