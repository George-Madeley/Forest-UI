"use client";
import useEventCallback from "@mui/utils/useEventCallback";
import { useContext, useMemo } from "react";

import AlertDialog from "../components/Dialogs/AlertDialog";
import ConfirmDialog from "../components/Dialogs/ConfirmDialog";
import PromptDialog from "../components/Dialogs/PromptDialog";
import dialogsContext, {
  CloseDialog,
  OpenAlertDialog,
  OpenConfirmDialog,
  OpenDialog,
  OpenPromptDialog,
} from "../contexts/dialogsContext";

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
  const ctx = useContext(dialogsContext);

  if (ctx === undefined) {
    throw new Error(
      "`useDialog()` hook can only be called within a Dialog Provider"
    );
  }

  const { open, close, slots: Components } = ctx;

  const {
    Alert = AlertDialog,
    Confirm = ConfirmDialog,
    Prompt = PromptDialog,
  } = Components;

  const alert = useEventCallback<OpenAlertDialog>(
    (msg, { onClose, ...options } = {}) =>
      open(Alert, { ...options, msg }, { onClose })
  );

  const confirm = useEventCallback<OpenConfirmDialog>(
    (msg, { onClose, ...options } = {}) =>
      open(Confirm, { ...options, msg }, { onClose })
  );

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
