"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import LinearProgress from "@mui/material/LinearProgress";
import { PortalProps } from "@mui/material/Portal";
import Typography from "@mui/material/Typography";
import { ReactNode, useContext, useId, useSyncExternalStore } from "react";

import dialogsContext from "../../contexts/dialogsContext";
import { DialogProps } from "../../types/dialogs";

/**
 * Options of `dialogs.progress`.
 */
export interface ProgressOptions {
  /**
   * A title for the dialog, which also labels the progress indicator.
   * @default "Please wait"
   */
  title?: ReactNode;
  /**
   * Text under the title.
   */
  msg?: ReactNode;
  /**
   * The initial variant. The first `report(value)` switches to `determinate`.
   * @default "indeterminate"
   */
  variant?: "determinate" | "indeterminate";
  /**
   * Whether to show a Cancel button, which aborts the task's `signal` and
   * resolves `null`. Escape cancels too.
   * @default false
   */
  cancellable?: boolean;
  /**
   * The text of the Cancel button.
   * @default "Cancel"
   */
  cancelText?: ReactNode;
  /**
   * The progress indicator.
   * @default "circular"
   */
  progress?: "linear" | "circular";
}

/**
 * Props for the controlled `ProgressDialog`.
 */
export interface ProgressDialogProps extends Omit<
  ProgressOptions,
  "cancellable" | "variant"
> {
  /**
   * Whether the dialog is open.
   */
  open: boolean;
  /**
   * The progress from 0 to 100.
   */
  value?: number;
  /**
   * Whether the indicator spins or shows `value`.
   * @default "determinate" with a `value`, else "indeterminate"
   */
  variant?: "determinate" | "indeterminate";
  /**
   * Shows a Cancel button that calls it; Escape calls it too.
   */
  onCancel?: () => void;
  /**
   * The element the dialog is portalled into.
   */
  container?: PortalProps["container"];
}

/**
 * A dialog showing the progress of a task, with a spinning (indeterminate) or
 * filling (determinate) circular or linear indicator and an optional Cancel
 * button. It can't be dismissed by clicking outside. `dialogs.progress` runs a
 * task in it; render it directly to control it yourself.
 *
 * @param props - The component props.
 * @returns The rendered dialog.
 */
export default function ProgressDialog(props: ProgressDialogProps) {
  /** The props, with defaults. */
  const {
    open,
    value,
    variant = value === undefined ? "indeterminate" : "determinate",
    title = "Please wait",
    msg,
    progress = "circular",
    onCancel,
    cancelText = "Cancel",
    container,
  } = props;
  /** Id prefix of the title and message. */
  const id = useId();
  /** `value` rounded and kept within 0–100, for a determinate indicator. */
  const percent =
    variant === "determinate"
      ? Math.round(Math.min(100, Math.max(0, value ?? 0)))
      : undefined;
  /** Props shared by both indicators. */
  const indicatorProps = {
    "aria-labelledby": `${id}-title`,
    ...(msg !== undefined && { "aria-describedby": `${id}-message` }),
    ...(percent === undefined
      ? { variant: "indeterminate" as const }
      : { variant: "determinate" as const, value: percent }),
  };

  return (
    <Dialog
      aria-labelledby={`${id}-title`}
      container={container}
      fullWidth
      maxWidth="xs"
      onClose={(_, reason) => {
        if (reason === "escapeKeyDown") onCancel?.();
      }}
      open={open}
    >
      <DialogTitle id={`${id}-title`}>{title}</DialogTitle>
      <DialogContent>
        {msg !== undefined && (
          <DialogContentText id={`${id}-message`} sx={{ mb: 2 }}>
            {msg}
          </DialogContentText>
        )}
        {progress === "circular" ? (
          <Box
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              py: 1,
            }}
          >
            <CircularProgress size={72} {...indicatorProps} />
            {percent !== undefined && (
              <Typography
                aria-hidden
                sx={{ position: "absolute" }}
                variant="body2"
              >
                {percent}%
              </Typography>
            )}
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <LinearProgress sx={{ flex: 1 }} {...indicatorProps} />
            {percent !== undefined && (
              <Typography aria-hidden sx={{ minWidth: "4ch" }} variant="body2">
                {percent}%
              </Typography>
            )}
          </Box>
        )}
      </DialogContent>
      {onCancel && (
        <DialogActions>
          <Button disabled={!open} onClick={onCancel}>
            {cancelText}
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
}

/**
 * The progress of a running task, as `dialogs.progress` reports it.
 */
export interface ProgressStore {
  /**
   * Gives the progress from 0 to 100, or `undefined` while indeterminate.
   *
   * @returns The progress.
   */
  get: () => number | undefined;
  /**
   * Calls `listener` on each report.
   *
   * @param listener - Called on each report.
   * @returns Stops listening.
   */
  subscribe: (listener: () => void) => () => void;
}

/**
 * Payload of the dialog `dialogs.progress` opens.
 */
export interface ProgressTaskDialogPayload extends Omit<
  ProgressOptions,
  "cancellable" | "variant"
> {
  /**
   * The task's progress.
   */
  store: ProgressStore;
  /**
   * Cancels the task; absent when it can't be cancelled.
   */
  cancel?: () => void;
}

/**
 * Props of the dialog `dialogs.progress` opens.
 */
export type ProgressTaskDialogProps = DialogProps<
  ProgressTaskDialogPayload,
  null
>;

/**
 * The dialog `dialogs.progress` opens: a `ProgressDialog` (or the provider's
 * `Progress` slot) following the task's reported progress.
 *
 * @param props - The dialog props.
 * @returns The rendered dialog.
 */
export function ProgressTaskDialog(props: ProgressTaskDialogProps) {
  /** The dialog state and its payload. */
  const { open, payload, container } = props;
  /** The task's progress, its cancel, and the dialog's options. */
  const { store, cancel, ...options } = payload;
  /** The provider's `Progress` slot, if any. */
  const Progress = useContext(dialogsContext)?.slots.Progress ?? ProgressDialog;
  /** The latest reported progress. */
  const value = useSyncExternalStore(store.subscribe, store.get, store.get);

  return (
    <Progress
      {...options}
      container={container}
      onCancel={cancel}
      open={open}
      value={value}
    />
  );
}
