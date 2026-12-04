"use client";

import { ComponentType, createContext } from "react";

import {
  AlertDialogProps,
  AlertOptions,
} from "../../components/Dialogs/AlertDialog";
import {
  ConfirmDialogProps,
  ConfirmOptions,
} from "../../components/Dialogs/ConfirmDialog";
import {
  PromptDialogProps,
  PromptOptions,
} from "../../components/Dialogs/PromptDialog";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";

/**
 * Dialog component type. This is the type the custom dialogs must satisfy
 */
export type DialogComponent<P, R> = React.ComponentType<DialogProps<P, R>>;

/**
 * Open an alert dialog. Returns a promise that resolves when the user
 * closes the dialog.
 *
 * @param msg The message to show in the dialog.
 * @param options Additional options for the dialog.
 * @returns A promise that resolves when the dialog is closed.
 */
export type OpenAlertDialog = (
  msg: React.ReactNode,
  options?: AlertOptions
) => Promise<void>;

/**
 * Open a confirmation dialog. Returns a promise that resolves to true if
 * the user confirms, false if the user cancels.
 *
 * @param msg The message to show in the dialog.
 * @param options Additional options for the dialog.
 * @returns A promise that resolves to true if the user confirms, false if the user cancels.
 */
export type OpenConfirmDialog = (
  msg: React.ReactNode,
  options?: ConfirmOptions
) => Promise<boolean>;

/**
 * Open a prompt dialog to request user input. Returns a promise that resolves to the input
 * if the user confirms, null if the user cancels.
 *
 * @param msg The message to show in the dialog.
 * @param options Additional options for the dialog.
 * @returns A promise that resolves to the user input if the user confirms, null if the user cancels.
 */
export type OpenPromptDialog = (
  msg: React.ReactNode,
  options?: PromptOptions
) => Promise<string | null>;

/**
 * Opens a custom dialog component. Returns a promise that resolves with the
 * dialog's result once it closes.
 */
export interface OpenDialog {
  /**
   * Open a dialog without payload.
   * @param Component The dialog component to open.
   * @param options Additional options for the dialog.
   */
  <P extends undefined, R>(
    Component: DialogComponent<P, R>,
    payload?: P,
    options?: OpenDialogOptions<R>
  ): Promise<R>;
  /**
   * Open a dialog and pass a payload.
   * @param Component The dialog component to open.
   * @param payload The payload to pass to the dialog.
   * @param options Additional options for the dialog.
   */
  <P, R>(
    Component: DialogComponent<P, R>,
    payload: P,
    options?: OpenDialogOptions<R>
  ): Promise<R>;
}

/**
 * Close a dialog and return a result.
 * @param dialog The dialog to close. The promise returned by `open`.
 * @param result The result to return from the dialog.
 * @returns A promise that resolves when the dialog is fully closed.
 */
export type CloseDialog = <R>(dialog: Promise<R>, result: R) => Promise<R>;

/**
 * Components used to render the built-in dialog variants.
 */
export interface DialogSlots {
  /**
   * The alert dialog component used for the alert variant
   */
  Alert?: ComponentType<AlertDialogProps>;
  /**
   * The confirm dialog component used for the confirm variant
   */
  Confirm?: ComponentType<ConfirmDialogProps>;
  /**
   * The prompt dialog component used for the prompt variant
   */
  Prompt?: ComponentType<PromptDialogProps>;
}

/**
 * Dialog state and methods exposed via {@link dialogsContext}.
 */
export interface DialogsContext {
  /**
   * Method to open a given dialog
   */
  open: OpenDialog;
  /**
   * Method to close a given dialog
   */
  close: CloseDialog;
  /**
   * Dialog variants and their corresponding component
   */
  slots: DialogSlots;
}

/**
 * Context containing methods to and open and close dialogs
 */
const dialogsContext = createContext<DialogsContext | undefined>(undefined);

export default dialogsContext;
