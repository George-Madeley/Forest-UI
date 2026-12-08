"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled, useThemeProps } from "@mui/material/styles";
import { ReactNode } from "react";

import useLoading from "../../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../../types/dialogs";
import alertDialogClasses, {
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
 * Alert Dialog props
 */
export type AlertDialogProps = DialogProps<AlertDialogPayload, void>;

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
  const { open, onClose, container } = props;
  /** The payload, with the theme's defaults. */
  const {
    msg,
    title = "Alert",
    okText = "Ok",
  } = useThemeProps({ props: props.payload, name: alertDialogName });
  /** Loading state and click handler that closes the dialog. */
  const [loading, handleClick] = useLoading(() => onClose());

  return (
    <AlertDialogRoot
      className={alertDialogClasses.root}
      container={container}
      fullWidth
      maxWidth="xs"
      onClose={() => onClose()}
      open={open}
    >
      <AlertDialogTitle className={alertDialogClasses.title}>
        {title}
      </AlertDialogTitle>
      <AlertDialogContent className={alertDialogClasses.content}>
        {msg}
      </AlertDialogContent>
      <AlertDialogActions className={alertDialogClasses.actions}>
        <AlertDialogOkButton
          className={alertDialogClasses.okButton}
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
