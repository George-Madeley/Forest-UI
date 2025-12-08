import { ProviderContext, SnackbarProvider } from "notistack";
import { createContext, Dispatch, RefObject, SetStateAction } from "react";

/**
 * Options associated with the notification system
 */
type NotiContentOptions = {
  /**
   * Whether to stage the notification in the staging area. Use if you want to
   * move notifications to a notification drawer after they have displayed
   */
  stage?: boolean;
  /**
   * The code number related to the notification. Used for error notifications
   */
  code?: number | string;
  /**
   * Callback to run when the notification leaves
   */
  onLeave?: () => void;
  /**
   * Callback to call when the user clicks the notification
   */
  onClick?: () => void;
} & Parameters<ProviderContext["enqueueSnackbar"]>[1];

/**
 * Notification Content
 */
export interface Noti {
  /**
   * Notification ID
   */
  id: number | string;
  /**
   * Notification message
   */
  message: Parameters<ProviderContext["enqueueSnackbar"]>[0];
  /**
   * Datetime the notification was fired
   */
  date: number;
  /**
   * Notification options
   */
  options: Partial<NotiContentOptions>;
}

/**
 * Notification Context
 */
export interface NotiContext {
  /**
   * Reference to the Snackbar provider
   */
  snackbarRef: RefObject<SnackbarProvider | null>;
  /**
   * List of all staged notifications
   */
  staged: Noti[];
  /**
   * List of all committed notifications
   */
  committed: Noti[];
  /**
   * Set the staged notification state
   */
  setStaged: Dispatch<SetStateAction<Noti[]>>;
  /**
   * Set the committed notification state
   */
  setCommitted: Dispatch<SetStateAction<Noti[]>>;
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
 * Notification context
 */
const notiContext = createContext<NotiContext | undefined>(undefined);

export default notiContext;
