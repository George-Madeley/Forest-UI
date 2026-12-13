"use client";

import { useCallback, useContext, useMemo } from "react";

import notiContext, {
  Noti,
  NotiContentOptions,
} from "../../contexts/notiContext";

/**
 * Notification methods and state returned by {@link useNoti}.
 */
export interface UseNotiReturn {
  /**
   * Add a notification of an error object. The function will infer the message,
   * error code, and stack to then add an error notification. Thrown strings
   * and other primitives are shown as the message.
   * @param error - The caught error to display as a notification
   * @returns the noti unique identifier
   */
  addErrorNoti: (error: unknown) => Noti["key"];
  /**
   * Adds a notification with the given message an options
   * @param message - The message to render
   * @param options - Options associated with the notification; `key`
   * defaults to a random unique number
   * @returns the noti unique identifier
   */
  addNoti: (
    message: Noti["message"],
    options?: Partial<NotiContentOptions>
  ) => Noti["key"];
  /**
   * Closes the Noti with the given key, after its exit transition. A Noti still
   * waiting for room to show is dropped.
   * @param key - The key of the noti to close. If no key is provided, all
   * staged notis are closed and the waiting ones dropped.
   */
  closeNoti: (key?: Noti["key"]) => void;
  /**
   * Remove the notification with the given key
   * @param key - The key of the notification to remove. If no key is provided,
   * all committed notis will be removed
   */
  removeNoti: (key?: Noti["key"]) => void;
  /**
   * List of all committed notifications
   */
  committedNoti: readonly Noti[];
  /**
   * Noti drawer open state
   */
  drawerOpen: boolean;
  /**
   * Toggle the Noti drawer open state. Note, if the `disableNotiDrawer` props
   * of the `NotiProvider` is set, this will not toggle the in-built Noti
   * drawer.
   */
  toggleDrawerOpen: {
    (value: boolean): void;
    (): void;
  };
}

/**
 * Adds, closes, and removes notifications, and exposes the committed
 * notifications and Noti drawer state.
 *
 * @returns The notification methods and state.
 * @throws If called outside a `NotiProvider`.
 */
export default function useNoti(): UseNotiReturn {
  /**
   * Notification context
   */
  const context = useContext(notiContext);

  if (context === undefined) {
    throw new Error(
      "`useNoti()` hook can only be called within a `NotiProvider`"
    );
  }

  /** Notification state and setters from the provider. */
  const {
    closeNoti,
    committed,
    drawerOpen,
    enqueueNoti,
    setCommitted,
    toggleDrawerOpen,
  } = context;

  /**
   * Commits the notification when asked to, then shows it.
   * @param notification - The notification to show
   */
  const display = useCallback(
    (notification: Noti) => {
      if (notification.commit) {
        setCommitted((prev) => [...prev, notification]);
      }
      enqueueNoti(notification);
    },
    [enqueueNoti, setCommitted]
  );

  /**
   * Adds a notification with the given message an options
   * @param message - The message to render
   * @param options - Options associated with the notification
   */
  const add = useCallback(
    (
      message: Noti["message"],
      options?: Partial<NotiContentOptions>
    ): Noti["key"] => {
      /** The notification to stage and display. */
      const notification: Noti = {
        date: Date.now(),
        message,
        key: Date.now() + Math.random(),
        variant: "info",
        ...options,
      };
      display(notification);
      return notification.key;
    },
    [display]
  );

  /**
   * Add a notification of an error object. The function will infer the message,
   * error code, and stack to then add an error notification. Thrown strings
   * and other primitives are shown as the message.
   * @param error - The caught error to display as a notification
   */
  const addError = useCallback(
    (err: unknown): Noti["key"] => {
      /** Unique key of the new notification. */
      const identifier = Date.now() + Math.random();
      /** The error notification, with defaults for non-object errors. */
      let notification: Noti = {
        date: Date.now(),
        message: "Unknown error",
        variant: "error",
        commit: true,
        code: "-1",
        key: identifier,
      };

      if (typeof err !== "object" && err !== undefined) {
        notification = { ...notification, message: String(err), code: "" };
      } else if (err !== null && err !== undefined) {
        /** The error code, if present. */
        const code: string = "code" in err ? (err.code as string) : "";
        /** The error message, defaulting to a network error. */
        let message: string | string[] = "Network Error";
        if ("message" in err) {
          message = err.message as typeof message;
        }
        notification = {
          date: Date.now(),
          message,
          variant: "error",
          commit: true,
          code,
          key: identifier,
        };
      }
      display(notification);
      return identifier;
    },
    [display]
  );

  /**
   * Remove the notification with the given key
   * @param key - The key of the notification to remove. If no key is provided,
   * all committed notis will be removed
   */
  const remove = useCallback(
    (key?: Noti["key"]) => {
      if (key !== undefined) {
        setCommitted((prev) =>
          prev.filter((notification) => notification.key !== key)
        );
      } else {
        setCommitted([]);
      }
    },
    [setCommitted]
  );

  return useMemo(
    (): UseNotiReturn => ({
      addNoti: add,
      addErrorNoti: addError,
      closeNoti,
      removeNoti: remove,
      committedNoti: committed,
      drawerOpen,
      toggleDrawerOpen,
    }),
    [add, addError, closeNoti, remove, committed, drawerOpen, toggleDrawerOpen]
  );
}
