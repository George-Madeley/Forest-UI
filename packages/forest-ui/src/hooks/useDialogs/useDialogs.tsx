"use client";
import { useEventCallback } from "@mui/material/utils";
import { useContext, useMemo } from "react";

import AlertDialog from "../../components/Dialogs/AlertDialog";
import ConfirmDialog from "../../components/Dialogs/ConfirmDialog";
import EditorDialog from "../../components/Dialogs/EditorDialog";
import { ProgressTaskDialog } from "../../components/Dialogs/ProgressDialog";
import PromptDialog from "../../components/Dialogs/PromptDialog";
import dialogsContext, {
  CloseDialog,
  OpenAlertDialog,
  OpenConfirmDialog,
  OpenDialog,
  OpenEditorDialog,
  OpenProgressDialog,
  OpenPromptDialog,
} from "../../contexts/dialogsContext";

/**
 * The return type of the `useDialogs` hook
 */
export interface DialogHook {
  /**
   * Method to open an Alert dialog
   */
  alert: OpenAlertDialog;
  /**
   * Method to open a Confirm dialog
   */
  confirm: OpenConfirmDialog;
  /**
   * Method to open a Prompt dialog
   */
  prompt: OpenPromptDialog;
  /**
   * Method to run a task in a Progress dialog
   */
  progress: OpenProgressDialog;
  /**
   * Method to open an Editor dialog
   */
  edit: OpenEditorDialog;
  /**
   * Method to open a custom dialog
   */
  open: OpenDialog;
  /**
   * Method to close any open dialog
   */
  close: CloseDialog;
}

/**
 * A hook that provides utility functions to easily open and close and variety of different and custom dialog
 * @returns The dialog manager functions
 */
export default function useDialogs(): DialogHook {
  /** Dialog manager from the nearest `DialogsProvider`. */
  const ctx = useContext(dialogsContext);

  if (ctx === undefined) {
    throw new Error(
      "`useDialog()` hook can only be called within a Dialog Provider"
    );
  }

  /** Generic open/close methods and any slot overrides set on the provider. */
  const { open, close, slots: Components } = ctx;

  /**
   * Components for the built-in variants, defaulting to the library dialogs.
   */
  const {
    Alert = AlertDialog,
    Confirm = ConfirmDialog,
    Prompt = PromptDialog,
    Editor = EditorDialog,
  } = Components;

  /**
   * Opens the alert dialog slot with `msg`; `onClose` is passed as an open
   * option rather than a dialog prop.
   */
  const alert = useEventCallback<OpenAlertDialog>(
    (msg, { onClose, ...options } = {}) =>
      open(Alert, { ...options, msg }, { onClose })
  );

  /**
   * Opens the confirm dialog slot with `msg`; `onClose` is passed as an open
   * option rather than a dialog prop.
   */
  const confirm = useEventCallback<OpenConfirmDialog>(
    (msg, { onClose, ...options } = {}) =>
      open(Confirm, { ...options, msg }, { onClose })
  );

  /**
   * Opens the prompt dialog slot with `msg`; `onClose` is passed as an open
   * option rather than a dialog prop.
   */
  const prompt = useEventCallback<OpenPromptDialog>(
    (msg, { onClose, ...options } = {}) =>
      open(Prompt, { ...options, msg }, { onClose })
  );

  /**
   * Opens the editor dialog slot with `value`; `onClose` is passed as an open
   * option rather than a dialog prop.
   */
  const edit = useEventCallback<OpenEditorDialog>(
    (value, { onClose, ...options } = {}) =>
      open(Editor, { ...options, value }, { onClose })
  );

  /**
   * Opens a progress dialog and runs the task, feeding its reports to the
   * dialog. The task starts here rather than in the dialog, so it runs once.
   */
  const progress = useEventCallback(
    <T,>(
      task: Parameters<OpenProgressDialog>[0],
      options: Parameters<OpenProgressDialog>[1] = {}
    ) => {
      /** The options the hook handles, and those for the dialog. */
      const { variant, cancellable, ...dialogOptions } = options;
      /** Aborted when the user cancels. */
      const controller = new AbortController();
      /** The latest report. */
      let value = variant === "determinate" ? 0 : undefined;
      /** The dialog's listeners. */
      const listeners = new Set<() => void>();

      return new Promise<T | null>((resolve, reject) => {
        /** The open dialog. */
        const dialog: Promise<null> = open(ProgressTaskDialog, {
          ...dialogOptions,
          store: {
            /**
             * Gives the latest report.
             *
             * @returns The progress.
             */
            get: () => value,
            /**
             * Calls `listener` on each report.
             *
             * @param listener - The dialog's listener.
             * @returns Stops listening.
             */
            subscribe: (listener) => {
              listeners.add(listener);
              return () => listeners.delete(listener);
            },
          },
          cancel: cancellable
            ? () => {
                controller.abort();
                resolve(null);
                void close(dialog, null);
              }
            : undefined,
        });

        Promise.resolve()
          .then(() =>
            task((next) => {
              value = next;
              listeners.forEach((listener) => listener());
            }, controller.signal)
          )
          .then(
            (result) => {
              if (controller.signal.aborted) return;
              resolve(result as T);
              void close(dialog, null);
            },
            (error: unknown) => {
              if (controller.signal.aborted) return;
              reject(error);
              void close(dialog, null);
            }
          );
      });
    }
  ) as OpenProgressDialog;

  return useMemo(
    () => ({
      alert,
      confirm,
      prompt,
      progress,
      edit,
      open,
      close,
    }),
    [alert, close, confirm, edit, open, progress, prompt]
  );
}
