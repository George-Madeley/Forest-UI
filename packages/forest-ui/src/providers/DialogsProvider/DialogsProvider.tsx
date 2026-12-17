/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PortalProps } from "@mui/material/Portal";
import { useEventCallback } from "@mui/material/utils";
import { PropsWithChildren, useId, useMemo, useRef, useState } from "react";

import dialogsContext, {
  DialogComponent,
  DialogSlots,
  OpenDialog,
} from "../../contexts/dialogsContext";
import { OpenDialogOptions } from "../../types/dialogs";

/**
 * The interface the provider uses to keep track of open dialogs
 */
interface DialogStackEntry<P, R> {
  /**
   * Unique key of the dialog so the internal state does not get reset when re-rendered
   */
  key: string;
  /**
   * The open state of the dialog
   */
  open: boolean;
  /**
   * Promise used to manually close a dialog
   */
  promise: Promise<R>;
  /**
   * The dialog component
   */
  Component: DialogComponent<P, R>;
  /**
   * The payload given to the dialog component
   */
  payload: P;
  /**
   * The on close method given to the dialog component
   * @param result - The result of the dialog
   * @returns Promise to await for any loading state
   */
  onClose: (result: R) => Promise<void>;
  /**
   * The resolve function
   */
  resolve: ((result: R) => void) | undefined;
}

/**
 * Dialog provider props
 */
export interface DialogProviderProps extends PropsWithChildren {
  /**
   * Milliseconds to keep a closed dialog mounted before removing it, so its
   * exit animation can finish.
   * @default 1000
   */
  unmountAfter?: number;
  /**
   * An HTML element or function that returns one.
   * The `container` will have the dialogs appended to it.
   *
   * This determines what providers the dialogs have access to
   *
   * You can also provide a callback, which is called in a React layout effect.
   * This lets you set the container from a ref, and also makes server-side rendering possible.
   *
   * By default, it uses the body of the top-level document object,
   * so it's simply `document.body` most of the time.
   */
  container?: PortalProps["container"];
  /**
   * Override the default dialog components with custom dialogs
   * @default {}
   */
  slots?: DialogSlots;
}

/** Default `slots`, shared so the context value stays memoised. */
const emptySlots: NonNullable<DialogProviderProps["slots"]> = {};

/**
 * Provider for Dialog stacks. The subtree of this component can use the `useDialogs` hook to
 * access the dialogs API. The dialogs are rendered in the order they are requested.
 */
export default function DialogsProvider({
  children,
  unmountAfter = 1000,
  container,
  slots = emptySlots,
}: DialogProviderProps) {
  /**
   * Stack of opened dialogs
   */
  const [stack, setStack] = useState<DialogStackEntry<any, any>[]>([]);

  /**
   * Id of this dialog provider
   */
  const providerId = useId();

  /**
   * Id of the current open dialog
   */
  const dialogId = useRef(0);

  /**
   * Dialog meta data
   */
  const dialogMetadata = useRef(
    new WeakMap<Promise<any>, DialogStackEntry<any, any>>()
  );

  /**
   * Open the given dialog component with the given payload and options
   */
  const requestDialog = useEventCallback<OpenDialog>(function open<P, R>(
    Component: DialogComponent<P, R>,
    payload: P,
    options: OpenDialogOptions<R> = {}
  ) {
    /** Called with the result before the dialog closes; defaults to a no-op. */
    const { onClose = async () => {} } = options;
    /**
     * Resolver for `promise`, captured so `closeDialog` can settle it later.
     */
    let resolve: DialogStackEntry<P, R>["resolve"] = undefined;
    /**
     * Promise returned to the caller; settles with the dialog's result on close.
     */
    const promise = new Promise<R>((resolveImpl) => {
      resolve = resolveImpl;
    });

    /** React key unique across providers, so nested providers never collide. */
    const key = `${providerId}-${dialogId.current}`;
    dialogId.current += 1;

    /** Stack entry for the new dialog; starts open. */
    const newEntry: DialogStackEntry<P, R> = {
      key,
      open: true,
      promise,
      Component,
      payload,
      onClose,
      resolve,
    };

    // Store metadata for reliable access during close
    dialogMetadata.current.set(promise, newEntry);

    setStack((prevStack) => [...prevStack, newEntry]);
    return promise;
  });

  /**
   * Close the given dialog
   */
  const closeDialog = useEventCallback(async function closeDialog<R>(
    dialog: Promise<R>,
    result: R
  ) {
    /** Stack entry for `dialog`, or `undefined` if it was never opened here. */
    const entryToClose = dialogMetadata.current.get(dialog);

    try {
      await entryToClose?.onClose(result);
    } finally {
      entryToClose?.resolve?.(result);
      setStack((prevStack) =>
        prevStack.map((entry) =>
          entry.promise === dialog ? { ...entry, open: false } : entry
        )
      );
      setTimeout(() => {
        // wait for closing animation
        setStack((prevStack) =>
          prevStack.filter((entry) => entry.promise !== dialog)
        );
        // WeakMap automatically cleans up when promise is garbage collected
      }, unmountAfter);
    }
    return dialog;
  });

  /**
   * Value for {@link dialogsContext}; memoised so consumers only re-render
   * when the slots change.
   */
  const contextValue = useMemo(
    () => ({
      open: requestDialog,
      close: closeDialog,
      slots,
    }),
    [requestDialog, closeDialog, slots]
  );

  return (
    <dialogsContext.Provider value={contextValue}>
      {children}
      {stack.map(({ key, open, Component, payload, promise }) => (
        <Component
          container={container}
          key={key}
          onClose={async (result) => {
            await closeDialog(promise, result);
          }}
          open={open}
          payload={payload}
        />
      ))}
    </dialogsContext.Provider>
  );
}

export { DialogsProvider };
