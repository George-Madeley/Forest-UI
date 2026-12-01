"use client";
import { useEventCallback } from "@mui/material/utils";
import { useContext, useMemo } from "react";

import AlertDialog from "../../components/Dialogs/AlertDialog";
import ConfirmDialog from "../../components/Dialogs/ConfirmDialog";
import PromptDialog from "../../components/Dialogs/PromptDialog";
import dialogsContext, {
  CloseDialog,
  OpenAlertDialog,
  OpenConfirmDialog,
  OpenDialog,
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

  return useMemo(
    () => ({
      alert,
      confirm,
      prompt,
      open,
      close,
    }),
    [alert, close, confirm, open, prompt]
  );
}
