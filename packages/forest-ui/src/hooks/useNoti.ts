import { useSnackbar } from "notistack";
import { ReactNode, useCallback, useContext, useMemo } from "react";

import notiContext, { Noti } from "../contexts/notiContext";

interface UseNotiReturn {
  /**
   * Add a notification of an error object. The function will infer the message,
   * error code, and stack to then add an error notification
   * @param error - The caught error to display as a notification
   */
  addErrorNoti: (error: unknown) => void;
  /**
   * Adds a notification with the given message an options
   * @param message - The message to render
   * @param options - Options associated with the notification
   */
  addNoti: (message: Noti["message"], options?: Noti["options"]) => void;
  /**
   * Remove the notification with the given ID
   * @param id - THe ID of the notification to remove
   */
  removeNoti: (id: Noti["id"]) => void;
  /**
   * Clears all notifications
   */
  clearNoti: () => void;
  /**
   * List of all committed notifications
   */
  committedNoti: Noti[];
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

export default function useNoti(): UseNotiReturn {
  /**
   * Used to display the added notification
   */
  const { enqueueSnackbar } = useSnackbar();

  /**
   * Notification context
   */
  const context = useContext(notiContext);

  if (context === undefined) {
    throw new Error(
      "`useNotification()` hook can only be called within a Notification Provider"
    );
  }

  const { setStaged, setCommitted, committed, drawerOpen, toggleDrawerOpen } =
    context;

  /**
   * Formats the notification prior to being displayed
   */
  const formatNotification = useCallback((notification: Noti) => {
    let content = "";
    if (notification.options.code) {
      content += `[Code: ${notification.options.code}] - `;
    }
    content += `${notification.message}`;
    return content;
  }, []);

  /**
   * Unstage the notification with the given ID
   * @param id - The ID of the notification to unstage
   */
  const unstage = useCallback(
    (id: Noti["id"]) => {
      setStaged((prev) =>
        prev.filter((notification) => notification.id !== id)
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
        unstage(noti.id);
      }
    },
    [setCommitted, unstage]
  );

  /**
   * Displays the notification
   */
  const display = useCallback(
    (notification: Noti) => {
      let body: ReactNode | null = null;
      if (
        typeof notification.message === "string" ||
        typeof notification.message === "number" ||
        typeof notification.message === "boolean"
      ) {
        body = formatNotification(notification);
      } else {
        body = notification.message;
      }
      enqueueSnackbar(body, {
        ...notification.options,
      });
      if (notification.options) {
        if (notification.options.stage) {
          commit(notification);
        } else {
          unstage(notification.id);
        }
        if (notification.options.onLeave) {
          notification.options.onLeave();
        }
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
    (message: Noti["message"], options?: Noti["options"]) => {
      const notification = {
        id: Date.now() + Math.random(),
        date: Date.now(),
        message,
        options: options ?? {},
      };
      setStaged((prev) => [notification, ...prev]);
      display(notification);
    },
    [display, setStaged]
  );

  /**
   * Add a notification of an error object. The function will infer the message,
   * error code, and stack to then add an error notification
   * @param error - The caught error to display as a notification
   */
  const addError = useCallback(
    (err: unknown) => {
      let notification: Noti = {
        id: Date.now() + Math.random(),
        date: Date.now(),
        message: "Unknown error",
        options: { variant: "error", stage: true, code: "-1" },
      };

      if (typeof err === "object" && err !== null) {
        const code: string = "code" in err ? (err.code as string) : "";
        let message: string | string[] = "Network Error";
        if ("message" in err) {
          message = err.message as typeof message;
        }
        notification = {
          id: Date.now() + Math.random(),
          date: Date.now(),
          message,
          options: { variant: "error", stage: true, code },
        };
      }
      setStaged((prev) => [notification, ...prev]);
      display(notification);
    },
    [display, setStaged]
  );

  /**
   * Remove the notification with the given ID
   * @param id - THe ID of the notification to remove
   */
  const remove = useCallback(
    (id: Noti["id"]) => {
      setCommitted((prev) =>
        prev.filter((notification) => notification.id !== id)
      );
    },
    [setCommitted]
  );

  /**
   * Clears all notifications
   */
  const clear = useCallback(() => {
    setCommitted([]);
  }, [setCommitted]);

  return useMemo(
    (): UseNotiReturn => ({
      addNoti: add,
      addErrorNoti: addError,
      clearNoti: clear,
      removeNoti: remove,
      committedNoti: committed,
      drawerOpen,
      toggleDrawerOpen,
    }),
    [add, addError, clear, remove, committed]
  );
}
