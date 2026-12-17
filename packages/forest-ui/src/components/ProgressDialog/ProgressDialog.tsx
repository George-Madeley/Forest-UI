"use client";

import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog, { DialogProps as MuiDialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import LinearProgress from "@mui/material/LinearProgress";
import { PortalProps } from "@mui/material/Portal";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { ReactNode, Ref, useContext, useId, useSyncExternalStore } from "react";

import dialogsContext from "../../contexts/dialogsContext";
import { DialogProps } from "../../types/dialogs";
import { mergeClasses } from "../../utils/classes";
import progressDialogClasses, {
  ProgressDialogClasses,
  ProgressDialogClassKey,
  progressDialogName,
} from "./progressDialogClasses";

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
   * Text under the title, which describes the progress indicator.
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
 * Props for the controlled `ProgressDialog`. Other props and the ref go to the
 * root `Dialog`.
 */
export interface ProgressDialogProps
  extends
    Omit<ProgressOptions, "cancellable" | "variant">,
    Omit<
      MuiDialogProps,
      | "open"
      | "onClose"
      | "container"
      | "children"
      | "ref"
      | "classes"
      | "title"
      | "className"
      | "sx"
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
  /**
   * Class names added to the root of the dialog.
   */
  className?: string;
  /**
   * Styles of the root of the dialog.
   */
  sx?: SxProps<Theme>;
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ProgressDialogClasses>;
  /**
   * Ref to the root of the dialog.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * The dialog root
 */
const ProgressDialogRoot = styled(Dialog, {
  name: progressDialogName,
  slot: "root" satisfies ProgressDialogClassKey,
})({});

/**
 * The dialog title
 */
const ProgressDialogTitle = styled(DialogTitle, {
  name: progressDialogName,
  slot: "title" satisfies ProgressDialogClassKey,
})({});

/**
 * The dialog content
 */
const ProgressDialogContent = styled(DialogContent, {
  name: progressDialogName,
  slot: "content" satisfies ProgressDialogClassKey,
})({});

/**
 * The text under the title
 */
const ProgressDialogMessage = styled(DialogContentText, {
  name: progressDialogName,
  slot: "message" satisfies ProgressDialogClassKey,
})(({ theme }) => ({ marginBottom: theme.spacing(2) }));

/**
 * The container of the indicator and its percentage
 */
const ProgressDialogProgress = styled("div", {
  name: progressDialogName,
  slot: "progress" satisfies ProgressDialogClassKey,
})<{ ownerState: { progress: "linear" | "circular" } }>(
  ({ ownerState, theme }) =>
    ownerState.progress === "circular"
      ? {
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: theme.spacing(1, 0),
        }
      : { display: "flex", alignItems: "center", gap: theme.spacing(2) }
);

/**
 * The circular indicator
 */
const ProgressDialogCircular = styled(CircularProgress, {
  name: progressDialogName,
  slot: "indicator" satisfies ProgressDialogClassKey,
})({});

/**
 * The linear indicator
 */
const ProgressDialogLinear = styled(LinearProgress, {
  name: progressDialogName,
  slot: "indicator" satisfies ProgressDialogClassKey,
})({ flex: 1 });

/**
 * The percentage beside a determinate indicator
 */
const ProgressDialogLabel = styled(Typography, {
  name: progressDialogName,
  slot: "label" satisfies ProgressDialogClassKey,
})<{ ownerState: { progress: "linear" | "circular" } }>(({ ownerState }) =>
  ownerState.progress === "circular"
    ? { position: "absolute" }
    : { minWidth: "4ch" }
);

/**
 * The container of the button
 */
const ProgressDialogActions = styled(DialogActions, {
  name: progressDialogName,
  slot: "actions" satisfies ProgressDialogClassKey,
})({});

/**
 * The Cancel button
 */
const ProgressDialogCancelButton = styled(Button, {
  name: progressDialogName,
  slot: "cancelButton" satisfies ProgressDialogClassKey,
})({});

/**
 * A dialog showing the progress of a task, with a spinning (indeterminate) or
 * filling (determinate) circular or linear indicator and an optional Cancel
 * button. It can't be dismissed by clicking outside. `dialogs.progress` runs a
 * task in it; render it directly to control it yourself. The theme's
 * `ForestProgressDialog` entry can default its props and style its parts.
 *
 * @param inProps - The component props.
 * @returns The rendered dialog.
 */
export default function ProgressDialog(inProps: ProgressDialogProps) {
  /** The props, with the theme's defaults. */
  const themedProps: ProgressDialogProps = useThemeProps({
    props: inProps,
    name: progressDialogName,
  });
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
    className,
    classes: classesProp,
    sx,
    ...dialogProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(progressDialogClasses, classesProp);
  /** Id prefix of the title and message. */
  const id = useId();
  /** `value` rounded and kept within 0 to 100, for a determinate indicator. */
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

  /** Owner state of the indicator's container and label. */
  const ownerState = { progress };

  return (
    <ProgressDialogRoot
      aria-labelledby={`${id}-title`}
      fullWidth
      maxWidth="xs"
      {...dialogProps}
      className={[classes.root, classes[progress], className]
        .filter(Boolean)
        .join(" ")}
      container={container}
      onClose={(_, reason) => {
        if (reason === "escapeKeyDown") onCancel?.();
      }}
      open={open}
      sx={sx}
    >
      <ProgressDialogTitle className={classes.title} id={`${id}-title`}>
        {title}
      </ProgressDialogTitle>
      <ProgressDialogContent className={classes.content}>
        {msg !== undefined && (
          <ProgressDialogMessage
            className={classes.message}
            id={`${id}-message`}
          >
            {msg}
          </ProgressDialogMessage>
        )}
        <ProgressDialogProgress
          className={classes.progress}
          ownerState={ownerState}
        >
          {progress === "circular" ? (
            <ProgressDialogCircular
              className={classes.indicator}
              size={72}
              {...indicatorProps}
            />
          ) : (
            <ProgressDialogLinear
              className={classes.indicator}
              {...indicatorProps}
            />
          )}
          {percent !== undefined && (
            <ProgressDialogLabel
              aria-hidden
              className={classes.label}
              ownerState={ownerState}
              variant="body2"
            >
              {percent}%
            </ProgressDialogLabel>
          )}
        </ProgressDialogProgress>
      </ProgressDialogContent>
      {onCancel && (
        <ProgressDialogActions className={classes.actions}>
          <ProgressDialogCancelButton
            className={classes.cancelButton}
            disabled={!open}
            onClick={onCancel}
          >
            {cancelText}
          </ProgressDialogCancelButton>
        </ProgressDialogActions>
      )}
    </ProgressDialogRoot>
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
