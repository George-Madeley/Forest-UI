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
 * Confirm options
 */
export interface ConfirmOptions extends OpenDialogOptions<boolean> {
  /**
   * A title for the dialog. Defaults to `'Confirm'`.
   */
  title?: ReactNode;
  /**
   * The text to show in the "Ok" button. Defaults to `'Ok'`.
   */
  okText?: ReactNode;
  /**
   * Denotes the purpose of the dialog. This will affect the color of the
   * "Ok" button. Defaults to `undefined`.
   */
  severity?: "error" | "info" | "success" | "warning";
  /**
   * The text to show in the "Cancel" button. Defaults to `'Cancel'`.
   */
  cancelText?: ReactNode;
}

/**
 * Confirm dialog payload
 */
export interface ConfirmDialogPayload extends ConfirmOptions {
  /**
   * Message to render in the confirm dialog
   */
  msg: ReactNode;
}

/**
 * Confirm Dialog Props
 */
export type ConfirmDialogProps = DialogProps<ConfirmDialogPayload, boolean>;

/**
 * Confirm dialog use to render a question to the user and quickly retrieve a boolean response
 */
export default function ConfirmDialog({
  open,
  payload,
  onClose,
  container,
}: ConfirmDialogProps) {
  /** Loading state and click handler that resolves the dialog with `false`. */
  const [cancelBtnLoading, handleCancelBtn] = useLoading(() => onClose(false));
  /** Loading state and click handler that resolves the dialog with `true`. */
  const [okBtnLoading, handleOkBtn] = useLoading(() => onClose(true));

  return (
    <Dialog
      container={container}
      fullWidth
      maxWidth="xs"
      onClose={() => onClose(false)}
      open={open}
    >
      <DialogTitle>{payload.title ?? "Confirm"}</DialogTitle>
      <DialogContent>{payload.msg}</DialogContent>
      <DialogActions>
        <Button
          autoFocus
          disabled={!open}
          loading={cancelBtnLoading}
          onClick={handleCancelBtn}
        >
          {payload.cancelText ?? "Cancel"}
        </Button>
        <Button
          color={payload.severity}
          disabled={!open}
          loading={okBtnLoading}
          onClick={handleOkBtn}
        >
          {payload.okText ?? "Ok"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
