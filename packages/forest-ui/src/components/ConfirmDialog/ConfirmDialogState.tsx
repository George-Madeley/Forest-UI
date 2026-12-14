"use client";

import {
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";

/**
 * What the content function of a stateful `dialogs.confirm` receives.
 */
export interface ConfirmContentProps<S> {
  /**
   * The dialog's state, starting at `initialState`.
   */
  state: S;
  /**
   * Updates the state, which re-renders the content.
   */
  setState: Dispatch<SetStateAction<S>>;
}

/**
 * Renders the message of a stateful `dialogs.confirm` from its state, e.g.
 * a checkbox for an extra choice.
 *
 * @param props - The state and its setter.
 * @returns The message.
 */
export type ConfirmContent<S> = (props: ConfirmContentProps<S>) => ReactNode;

/**
 * Props of {@link ConfirmDialogState}.
 */
export interface ConfirmDialogStateProps<S> {
  /**
   * The state the content starts with.
   */
  initialState: S;
  /**
   * Renders the content from the state.
   */
  children: ConfirmContent<S>;
  /**
   * Receives the state each time it changes, and once on mount.
   *
   * @param state - The latest state.
   */
  onChange: (state: S) => void;
}

/**
 * Holds the state of a stateful `dialogs.confirm` inside the dialog, so its
 * content re-renders as the user changes it, and reports it to the opener.
 *
 * @param props - See {@link ConfirmDialogStateProps}.
 * @param props.initialState - The state the content starts with.
 * @param props.children - Renders the content from the state.
 * @param props.onChange - Receives the state as it changes.
 * @returns The rendered content.
 */
export default function ConfirmDialogState<S>({
  initialState,
  children,
  onChange,
}: ConfirmDialogStateProps<S>) {
  /** The content's state. */
  const [state, setState] = useState(initialState);

  useEffect(() => {
    onChange(state);
  }, [onChange, state]);

  return children({ state, setState });
}
