"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { ReactNode } from "react";

import useLoading from "../../hooks/useLoading";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";

/**
 * Alert options
 */
export interface AlertOptions extends OpenDialogOptions<void> {
  /**
   * A title for the dialog. Defaults to `'Alert'`.
   */
  title?: ReactNode;
  /**
   * The text to show in the "Ok" button. Defaults to `'Ok'`.
   */
  okText?: ReactNode;
}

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
 * Dialog to quick alert the user to come information
 */
export default function AlertDialog({
  open,
  payload,
  onClose,
  container,
}: AlertDialogProps) {
  /** Loading state and click handler that closes the dialog. */
  const [loading, handleClick] = useLoading(() => onClose());

  return (
    <Dialog
      container={container}
      fullWidth
      maxWidth="xs"
      onClose={() => onClose()}
      open={open}
    >
      <DialogTitle>{payload.title ?? "Alert"}</DialogTitle>
      <DialogContent>{payload.msg}</DialogContent>
      <DialogActions>
        <Button disabled={!open} loading={loading} onClick={handleClick}>
          {payload.okText ?? "Ok"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
