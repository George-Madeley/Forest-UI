"use client";

import {
  OptionsObject,
  ProviderContext,
  SnackbarKey,
  SnackbarProvider,
} from "notistack";
import { createContext, Dispatch, RefObject, SetStateAction } from "react";

/**
 * Options associated with the notification system
 */
export type NotiContentOptions = {
  /**
   * Whether to commit the notification in the committed area. Use if you want to
   * move notifications to a notification drawer after they have displayed
   */
  commit?: boolean;
  /**
   * The code number related to the notification. Used for error notifications
   */
  code?: number | string;
  /**
   * Callback to run when the notification leaves, once its exit transition
   * has finished
   */
  onLeave?: () => void;
  /**
   * Callback to call when the user clicks the notification
   */
  onClick?: () => void;
  /**
   * Unique identifier to reference a snackbar.
   * @default string random unique string
   */
  key: SnackbarKey;
  /**
   * The variant of the notification to show
   */
  variant?: Exclude<OptionsObject["variant"], "default">;
  /**
   * Renders a string `message` as HTML. Only set this for trusted content:
   * HTML from users or servers can inject scripts (XSS). Without it, strings
   * are shown as plain text.
   * @default false
   */
  html?: boolean;
} & OptionsObject;

/**
 * Notification Content
 */
export type Noti = {
  /**
   * Notification message
   */
  message: Parameters<ProviderContext["enqueueSnackbar"]>[0];
  /**
   * Datetime the notification was fired
   */
  date: number;
} & NotiContentOptions;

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
