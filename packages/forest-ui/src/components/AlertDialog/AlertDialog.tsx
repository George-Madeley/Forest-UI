"use client";

import Button from "@mui/material/Button";
import Dialog, { DialogProps as MuiDialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled, useThemeProps } from "@mui/material/styles";
import { ReactNode, Ref } from "react";

import useLoading from "../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";
import { mergeClasses } from "../../utils/classes";
import alertDialogClasses, {
  AlertDialogClasses,
  AlertDialogClassKey,
  alertDialogName,
} from "./alertDialogClasses";

/**
 * Alert options
 */
export interface AlertOptions extends OpenDialogOptions<void> {
  /**
   * A title for the dialog.
   * @default "Alert"
   */
  title?: ReactNode;
  /**
   * The text to show in the "Ok" button.
   * @default "Ok"
   */
  okText?: ReactNode;
}

/**
 * The alert options a theme can default, through
 * `theme.components.ForestAlertDialog.defaultProps`.
 */
export type AlertThemeProps = Omit<AlertOptions, "onClose">;

/**
 * Alert Dialog payload
 */
export interface AlertDialogPayload extends AlertOptions {
  /**
   * Message to render in the alert
   */
  msg: ReactNode;
}

/**
 * Alert Dialog props. Other props and the ref go to the root `Dialog`.
 */
export interface AlertDialogProps
  extends
    DialogProps<AlertDialogPayload, void>,
    Omit<
      MuiDialogProps,
      "open" | "onClose" | "container" | "children" | "ref" | "classes"
    > {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<AlertDialogClasses>;
  /**
   * Ref to the root of the dialog.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The dialog root
 */
const AlertDialogRoot = styled(Dialog, {
  name: alertDialogName,
  slot: "root" satisfies AlertDialogClassKey,
})({});

/**
 * The dialog title
 */
const AlertDialogTitle = styled(DialogTitle, {
  name: alertDialogName,
  slot: "title" satisfies AlertDialogClassKey,
})({});

/**
 * The dialog content
 */
const AlertDialogContent = styled(DialogContent, {
  name: alertDialogName,
  slot: "content" satisfies AlertDialogClassKey,
})({});

/**
 * The container of the button
 */
const AlertDialogActions = styled(DialogActions, {
  name: alertDialogName,
  slot: "actions" satisfies AlertDialogClassKey,
})({});

/**
 * The OK button
 */
const AlertDialogOkButton = styled(Button, {
  name: alertDialogName,
  slot: "okButton" satisfies AlertDialogClassKey,
})({});

/**
 * Dialog to quickly alert the user to some information. The theme's
 * `ForestAlertDialog` entry can default its options and style its parts.
 *
 * @param props - The dialog props.
 * @returns The rendered dialog.
 */
export default function AlertDialog(props: AlertDialogProps) {
  /** The dialog state and its payload. */
  const {
    open,
    onClose,
    container,
    payload,
    className,
    classes: classesProp,
    ...dialogProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(alertDialogClasses, classesProp);
  /** The payload, with the theme's defaults. */
  const {
    msg,
    title = "Alert",
    okText = "Ok",
  } = useThemeProps({ props: payload, name: alertDialogName });
  /** Loading state and click handler that closes the dialog. */
  const [loading, handleClick] = useLoading(() => onClose());

  return (
    <AlertDialogRoot
      fullWidth
      maxWidth="xs"
      {...dialogProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      container={container}
      onClose={() => onClose()}
      open={open}
    >
      <AlertDialogTitle className={classes.title}>{title}</AlertDialogTitle>
      <AlertDialogContent className={classes.content}>{msg}</AlertDialogContent>
      <AlertDialogActions className={classes.actions}>
        <AlertDialogOkButton
          className={classes.okButton}
          disabled={!open}
          loading={loading}
          onClick={handleClick}
        >
          {okText}
        </AlertDialogOkButton>
      </AlertDialogActions>
    </AlertDialogRoot>
  );
}
