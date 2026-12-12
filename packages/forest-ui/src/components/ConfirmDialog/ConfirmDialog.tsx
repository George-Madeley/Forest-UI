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
import confirmDialogClasses, {
  ConfirmDialogClasses,
  ConfirmDialogClassKey,
  confirmDialogName,
} from "./confirmDialogClasses";

/**
 * Confirm options
 */
export interface ConfirmOptions extends OpenDialogOptions<boolean> {
  /**
   * A title for the dialog.
   * @default "Confirm"
   */
  title?: ReactNode;
  /**
   * The text to show in the "Ok" button.
   * @default "Ok"
   */
  okText?: ReactNode;
  /**
   * Denotes the purpose of the dialog. This will affect the color of the
   * "Ok" button.
   */
  severity?: "error" | "info" | "success" | "warning";
  /**
   * The text to show in the "Cancel" button.
   * @default "Cancel"
   */
  cancelText?: ReactNode;
}

/**
 * The confirm options a theme can default, through
 * `theme.components.ForestConfirmDialog.defaultProps`.
 */
export type ConfirmThemeProps = Omit<ConfirmOptions, "onClose">;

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
 * Confirm Dialog Props. Other props and the ref go to the root `Dialog`.
 */
export interface ConfirmDialogProps
  extends
    DialogProps<ConfirmDialogPayload, boolean>,
    Omit<
      MuiDialogProps,
      "open" | "onClose" | "container" | "children" | "ref" | "classes"
    > {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ConfirmDialogClasses>;
  /**
   * Ref to the root of the dialog.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The dialog root
 */
const ConfirmDialogRoot = styled(Dialog, {
  name: confirmDialogName,
  slot: "root" satisfies ConfirmDialogClassKey,
})({});

/**
 * The dialog title
 */
const ConfirmDialogTitle = styled(DialogTitle, {
  name: confirmDialogName,
  slot: "title" satisfies ConfirmDialogClassKey,
})({});

/**
 * The dialog content
 */
const ConfirmDialogContent = styled(DialogContent, {
  name: confirmDialogName,
  slot: "content" satisfies ConfirmDialogClassKey,
})({});

/**
 * The container of the buttons
 */
const ConfirmDialogActions = styled(DialogActions, {
  name: confirmDialogName,
  slot: "actions" satisfies ConfirmDialogClassKey,
})({});

/**
 * The Cancel button
 */
const ConfirmDialogCancelButton = styled(Button, {
  name: confirmDialogName,
  slot: "cancelButton" satisfies ConfirmDialogClassKey,
})({});

/**
 * The OK button
 */
const ConfirmDialogOkButton = styled(Button, {
  name: confirmDialogName,
  slot: "okButton" satisfies ConfirmDialogClassKey,
})({});

/**
 * Confirm dialog used to ask the user a question and quickly get a boolean
 * response. The theme's `ForestConfirmDialog` entry can default its options and
 * style its parts.
 *
 * @param props - The dialog props.
 * @returns The rendered dialog.
 */
export default function ConfirmDialog(props: ConfirmDialogProps) {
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
  const classes = mergeClasses(confirmDialogClasses, classesProp);
  /** The payload, with the theme's defaults. */
  const {
    msg,
    title = "Confirm",
    okText = "Ok",
    cancelText = "Cancel",
    severity,
  } = useThemeProps({ props: payload, name: confirmDialogName });
  /** Loading state and click handler that resolves the dialog with `false`. */
  const [cancelBtnLoading, handleCancelBtn] = useLoading(() => onClose(false));
  /** Loading state and click handler that resolves the dialog with `true`. */
  const [okBtnLoading, handleOkBtn] = useLoading(() => onClose(true));

  return (
    <ConfirmDialogRoot
      fullWidth
      maxWidth="xs"
      {...dialogProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      container={container}
      onClose={() => onClose(false)}
      open={open}
    >
      <ConfirmDialogTitle className={classes.title}>{title}</ConfirmDialogTitle>
      <ConfirmDialogContent className={classes.content}>
        {msg}
      </ConfirmDialogContent>
      <ConfirmDialogActions className={classes.actions}>
        <ConfirmDialogCancelButton
          autoFocus
          className={classes.cancelButton}
          disabled={!open}
          loading={cancelBtnLoading}
          onClick={handleCancelBtn}
        >
          {cancelText}
        </ConfirmDialogCancelButton>
        <ConfirmDialogOkButton
          className={classes.okButton}
          color={severity}
          disabled={!open}
          loading={okBtnLoading}
          onClick={handleOkBtn}
        >
          {okText}
        </ConfirmDialogOkButton>
      </ConfirmDialogActions>
    </ConfirmDialogRoot>
  );
}
