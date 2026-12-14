"use client";

import { ComponentType, createContext } from "react";

import { AlertDialogProps, AlertOptions } from "../../components/AlertDialog";
import {
  ConfirmContent,
  ConfirmDialogProps,
  ConfirmOptions,
} from "../../components/ConfirmDialog";
import {
  EditorDialogProps,
  EditorOptions,
} from "../../components/EditorDialog";
import {
  ProgressDialogProps,
  ProgressOptions,
} from "../../components/ProgressDialog";
import {
  PromptDialogProps,
  PromptOptions,
} from "../../components/PromptDialog";
import { DialogProps, OpenDialogOptions } from "../../types/dialogs";
import { ExplicitOmit } from "../../types/utility";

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
 * Options of a stateful `dialogs.confirm`, whose message is a function of
 * state held in the dialog.
 */
export interface ConfirmStateOptions<S> extends ExplicitOmit<
  ConfirmOptions,
  "onClose"
> {
  /**
   * The state the message starts with, and the type the dialog resolves to.
   */
  initialState: S;
  /**
   * Runs before the dialog closes, with the state if the user confirms, or
   * `null` if the user cancels.
   */
  onClose?: (result: S | null) => Promise<void>;
}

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
 * Open a confirmation dialog whose message renders from state held in the
 * dialog, e.g. a checkbox for an extra choice.
 *
 * @param msg Renders the message from the state and its setter.
 * @param options Additional options, with the initial state.
 * @returns A promise that resolves to the state if the user confirms, or `null` if the user cancels.
 */
export type OpenConfirmStateDialog = <S>(
  msg: ConfirmContent<S>,
  options: ConfirmStateOptions<S>
) => Promise<S | null>;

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
 * Reports a task's progress from 0 to 100 to its dialog; without a value, the
 * indicator spins again.
 *
 * @param value - The progress.
 */
export type ReportProgress = (value?: number) => void;

/**
 * Open a progress dialog and run `task` in it. Returns a promise that resolves
 * to the task's result, or `null` if the user cancels, and rejects with the
 * task's error. The dialog closes in each case.
 *
 * @param task - The work to do; it reports progress, and should stop when
 * `signal` aborts.
 * @param options Additional options for the dialog.
 * @returns The task's result, or `null` if cancelled.
 */
export type OpenProgressDialog = <T>(
  task: (report: ReportProgress, signal: AbortSignal) => Promise<T>,
  options?: ProgressOptions
) => Promise<T | null>;

/**
 * Open an editor dialog for longer text. Returns a promise that resolves to the
 * edited text if the user confirms, null if the user cancels.
 *
 * @param value The text to start from.
 * @param options Additional options for the dialog.
 * @returns The edited text, or `null` if cancelled.
 */
export type OpenEditorDialog = (
  value: string,
  options?: EditorOptions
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
  /**
   * The controlled progress dialog used for the progress variant
   */
  Progress?: ComponentType<ProgressDialogProps>;
  /**
   * The editor dialog component used for the edit variant
   */
  Editor?: ComponentType<EditorDialogProps>;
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
