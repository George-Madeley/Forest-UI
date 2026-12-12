"use client";

import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled, useThemeProps } from "@mui/material/styles";
import { CustomContentProps, SnackbarContent, useSnackbar } from "notistack";
import { forwardRef, useCallback } from "react";

import { mergeClasses } from "../../utils/classes";
import notiAlertClasses, {
  NotiAlertClasses,
  notiAlertName,
} from "./notiAlertClasses";

/**
 * Notification alert props.
 *
 * Extends notistack's {@link CustomContentProps}, the shape notistack passes
 * to any custom snackbar content component registered via `Components`.
 */
export interface NotiAlertProps extends CustomContentProps {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<NotiAlertClasses>;
}
/**
 * Themed wrapper around notistack's `SnackbarContent`, used as the root
 * element for the `NotiAlert` component.
 */
const NotiAlertRoot = styled(SnackbarContent, {
  name: notiAlertName,
  slot: "root",
})({
  width: "20rem",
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
 * Themed wrapper around MUI's `Stack`, used to lay out any custom action(s)
 * provided by notistack alongside the dismiss button.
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
 * Notification alert component. A custom replacement for notistack's
 * default snackbar content, rendered as a themed MUI `Alert` with a
 * built-in dismiss button and support for notistack's custom `action`s.
 */
const NotiAlert = forwardRef<HTMLDivElement, NotiAlertProps>(
  function NotiAlert(inProps, ref) {
    /** Props merged with theme default props for `notiAlertName`. */
    const props = useThemeProps({ props: inProps, name: notiAlertName });
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(notiAlertClasses, props.classes);

    /** notistack action that dismisses a snackbar by key. */
    const { closeSnackbar } = useSnackbar();

    /**
     * Dismisses the notification when the close button is pressed.
     */
    const handleDismiss = useCallback(() => {
      closeSnackbar(props.id);
    }, [props.id, closeSnackbar]);

    return (
      <NotiAlertRoot className={classes.root} ref={ref}>
        <NotiAlertContent
          action={
            <NotiAlertActions
              className={classes.actions}
              direction="row"
              spacing={1}
            >
              {typeof props.action === "function"
                ? props.action(props.id)
                : props.action}
              <NotiAlertCloseButton
                aria-label="Dismiss notification"
                className={classes.closeButton}
                color="inherit"
                onClick={handleDismiss}
                size="small"
              >
                <CloseIcon />
              </NotiAlertCloseButton>
            </NotiAlertActions>
          }
          className={classes.content}
          severity={props.variant === "default" ? "info" : props.variant}
        >
          {props.message}
        </NotiAlertContent>
      </NotiAlertRoot>
    );
  }
);

export default NotiAlert;
