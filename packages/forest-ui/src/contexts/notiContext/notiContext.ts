"use client";

import { createContext, Dispatch, ReactNode, SetStateAction } from "react";

/**
 * Unique identifier of a notification.
 */
export type NotiKey = string | number;

/* eslint-disable @typescript-eslint/no-empty-object-type -- augmented by apps */
/**
 * Adds variants to {@link NotiVariant}, or removes built-in ones. Set a name
 * to `true` to add it, or a built-in variant to `false` to remove it:
 *
 * ```ts
 * declare module "@forest/ui/contexts/notiContext" {
 *   interface NotiVariantOverrides {
 *     upload: true;
 *     warning: false;
 *   }
 * }
 * ```
 *
 * Render an added variant with `NotiProvider`'s `components`; without one,
 * it looks like `info`.
 */
export interface NotiVariantOverrides {}
/* eslint-enable @typescript-eslint/no-empty-object-type */

/**
 * The names in {@link NotiVariantOverrides} set to `Value`.
 */
type OverriddenNotiVariants<Value extends boolean> = {
  [Name in keyof NotiVariantOverrides]: NotiVariantOverrides[Name] extends Value
    ? Name
    : never;
}[keyof NotiVariantOverrides];

/**
 * The variant of a notification, which sets how it looks: the built-in
 * severities, which set its colour and icon, with the changes of
 * {@link NotiVariantOverrides}.
 */
export type NotiVariant =
  | Exclude<
      "success" | "error" | "warning" | "info",
      OverriddenNotiVariants<false>
    >
  | OverriddenNotiVariants<true>;

/**
 * Content shown beside a notification's dismiss button: a node, or a function
 * given the notification's key that returns one.
 */
export type NotiAction = ReactNode | ((key: NotiKey) => ReactNode);

/**
 * Options associated with the notification system
 */
export interface NotiContentOptions {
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
   * Callback to call when the user clicks the notification on screen
   */
  onClick?: () => void;
  /**
   * Makes the notification on screen an action area: pressing anywhere on
   * it, or Enter or Space while it has focus, calls this with its key. It
   * lifts and highlights on hover and focus; `action` and the dismiss button
   * stay buttons of their own.
   */
  actionArea?: (key: NotiKey) => void;
  /**
   * Unique identifier of the notification. A notification whose key is
   * already on screen or queued isn't shown again.
   */
  key: NotiKey;
  /**
   * The variant of the notification to show
   * @default "info"
   */
  variant?: NotiVariant;
  /**
   * Renders a string `message` as HTML. Only set this for trusted content:
   * HTML from users or servers can inject scripts (XSS). Without it, strings
   * are shown as plain text.
   * @default false
   */
  html?: boolean;
  /**
   * Milliseconds before the notification closes by itself, overriding the
   * `NotiProvider`'s `autoHideDuration`. `null` keeps it open. A notification
   * with an `action` stays open unless this is set, so keyboard users have
   * time to reach the action.
   */
  autoHideDuration?: number | null;
  /**
   * If true, the notification never closes by itself, nor to make room for a
   * newer one while another can be closed instead.
   * @default false
   */
  persist?: boolean;
  /**
   * Shown beside the dismiss button, and beside the Close button in the
   * notification drawer.
   */
  action?: NotiAction;
}

/**
 * Notification Content
 */
export interface Noti extends NotiContentOptions {
  /**
   * Notification message
   */
  message: ReactNode;
  /**
   * Datetime the notification was fired
   */
  date: number;
}

/**
 * Notification Context
 */
export interface NotiContext {
  /**
   * Notifications on screen or waiting for room to show, oldest first
   */
  staged: readonly Noti[];
  /**
   * List of all committed notifications
   */
  committed: Noti[];
  /**
   * Shows the notification, or queues it while `maxSnack` are on screen.
   * Ignored when `preventDuplicate` is set and one with the same message is
   * on screen or queued.
   */
  enqueueNoti: (noti: Noti) => void;
  /**
   * Closes the notification with the given key, or every staged notification
   * when no key is given.
   */
  closeNoti: (key?: NotiKey) => void;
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
