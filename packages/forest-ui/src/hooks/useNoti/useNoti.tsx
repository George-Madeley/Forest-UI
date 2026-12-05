"use client";

import { useSnackbar } from "notistack";
import { ReactNode, useCallback, useContext, useMemo } from "react";

import notiContext, {
  Noti,
  NotiContentOptions,
} from "../../contexts/notiContext";

/**
 * Notification methods and state returned by {@link useNoti}.
 */
interface UseNotiReturn {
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
   * @param options - Options associated with the notification
   * @returns the noti unique identifier
   */
  addNoti: (
    message: Noti["message"],
    options?: Partial<NotiContentOptions>
  ) => Noti["key"];
  /**
   * Closes the Noti with the given key
   * @param key - THe key of the noti to close. If no key is provided, all
   * staged notis will be closed.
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
   * Used to display the added notification
   */
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();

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
  const { setStaged, setCommitted, committed, drawerOpen, toggleDrawerOpen } =
    context;

  /**
   * Formats the notification prior to being displayed
   */
  const formatNotification = useCallback((notification: Noti) => {
    /** The formatted notification text. */
    let content = "";
    if (
      notification.code !== undefined &&
      notification.code !== null &&
      notification.code !== ""
    ) {
      content += `[Code: ${notification.code}] - `;
    }
    content += `${notification.message}`;
    return content;
  }, []);

  /**
   * Unstage the notification with the given key
   * @param key - The key of the notification to unstage
   */
  const unstage = useCallback(
    (key: Noti["key"]) => {
      setStaged((prev) =>
        prev.filter((notification) => notification.key !== key)
      );
    },
    [setStaged]
  );

  /**
   * Commit the notification with the given ID
   * @param id - The ID of the notification to commit
   */
  const commit = useCallback(
    (noti: Noti) => {
      if (noti) {
        setCommitted((prev) => [...prev, noti]);
        unstage(noti.key);
      }
    },
    [setCommitted, unstage]
  );

  /**
   * Displays the notification
   */
  const display = useCallback(
    (notification: Noti) => {
      /** The rendered notification content. */
      let body: ReactNode | null = null;
      if (notification.html && typeof notification.message === "string") {
        body = (
          <div dangerouslySetInnerHTML={{ __html: notification.message }} />
        );
      } else if (
        typeof notification.message === "string" ||
        typeof notification.message === "number" ||
        typeof notification.message === "boolean"
      ) {
        body = formatNotification(notification);
      } else {
        body = notification.message;
      }
      enqueueSnackbar(body, {
        ...notification,
        /**
         * Runs the caller's `onExited`, then `onLeave`.
         *
         * @param node - The exited snackbar element.
         * @param key - The snackbar's key.
         */
        onExited: (node, key) => {
          notification.onExited?.(node, key);
          notification.onLeave?.();
        },
      });
      if (notification.commit) {
        commit(notification);
      } else {
        unstage(notification.key);
      }
    },
    [commit, enqueueSnackbar, formatNotification, unstage]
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
      /** Unique key of the new notification. */
      const identifier = Date.now() + Math.random();
      /** The notification to stage and display. */
      const notification: Noti = {
        date: Date.now(),
        message,
        key: identifier,
        variant: "info",
        ...options,
      };
      setStaged((prev) => [notification, ...prev]);
      display(notification);
      return identifier;
    },
    [display, setStaged]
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
      setStaged((prev) => [notification, ...prev]);
      display(notification);
      return identifier;
    },
    [display, setStaged]
  );

  /**
   * Closes the Noti with the given key
   * @param key - THe key of the noti to close. If no key is provided, all
   * staged notis will be closed.
   */
  const close = useCallback(
    (key?: Noti["key"]) => closeSnackbar(key),
    [closeSnackbar]
  );

  /**
   * Remove the notification with the given key
   * @param key - The key of the notification to remove. If no key is provided,
   * all committed notis will be removed
   */
  const remove = useCallback(
    (key?: Noti["key"]) => {
      if (key) {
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
      closeNoti: close,
      removeNoti: remove,
      committedNoti: committed,
      drawerOpen,
      toggleDrawerOpen,
    }),
    [add, addError, close, remove, committed, drawerOpen, toggleDrawerOpen]
  );
}
