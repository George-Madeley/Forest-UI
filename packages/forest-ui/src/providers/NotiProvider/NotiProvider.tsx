"use client";

import { drawerClasses } from "@mui/material/Drawer";
import { SnackbarProvider, SnackbarProviderProps } from "notistack";
import {
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import NotiAlert from "../../components/NotiAlert";
import NotiDrawer from "../../components/NotiDrawer";
import notiContext, { Noti } from "../../contexts/notiContext";
import useEventListener from "../../hooks/useEventListener";
import useToggle from "../../hooks/useToggle";

/**
 * Props for the notification provider
 */
interface NotiProviderProps extends Omit<
  SnackbarProviderProps,
  "children" | "Components" | "ref"
> {
  /**
   * If true, prevents all notifications from being added the commit area.
   * Toggling the value to tue will also erase all notifications in the
   * committed area.
   */
  disableCommitArea?: boolean;
  /**
   * If true, the in-built notification drawer will be disabled and never open
   */
  disableNotiDrawer?: boolean;
  /**
   * Notification staging area positional offsets. Uses if you need to make sure
   * the staging area does not overlap certain sections of the UI such as
   * navigational bars.
   */
  scrollOffset?: {
    /**
     * Offset in px from the top, shrinking to 0 as the page scrolls past it.
     */
    top?: number;
    /** Offset in px from the right, applied as the page nears its right edge. */
    right?: number;
    /** Offset in px from the bottom, applied as the page nears its end. */
    bottom?: number;
    /** Offset in px from the left, shrinking to 0 as the page scrolls past it. */
    left?: number;
  };
}

/**
 * A component built on top of Notistack that allows the user to commit
 * notifications to a area that can alter be used as a notification drawer.
 */
export default function NotiProvider(
  props: PropsWithChildren<NotiProviderProps>
) {
  /**
   * Reference to the Notistack Snackbar provider component
   */
  const snackbarRef = useRef<SnackbarProvider>(null);

  /**
   * Filters out all of the props not apart of the Notistack Snackbar provider
   * props
   */
  const {
    scrollOffset,
    disableCommitArea = false,
    ...snackbarProviderProps
  } = props;
  /** Staging area offsets, compared by value so a new object each render is harmless. */
  const offsetTop = scrollOffset?.top;
  /** Right offset. */
  const offsetRight = scrollOffset?.right;
  /** Bottom offset. */
  const offsetBottom = scrollOffset?.bottom;
  /** Left offset. */
  const offsetLeft = scrollOffset?.left;
  /** Whether any offset is set; without one, there is no scroll work to do. */
  const hasScrollOffset =
    offsetTop !== undefined ||
    offsetRight !== undefined ||
    offsetBottom !== undefined ||
    offsetLeft !== undefined;

  /**
   * List of all staged notifications. These are notifications that appear to
   * the user then automatically close after a specified duration of time
   */
  const [staged, setStaged] = useState<Noti[]>([]);

  /**
   * The open state for the notification drawer
   */
  const [drawerOpen, toggleDrawerOpen] = useToggle(false);

  /**
   * List of all committed notifications. These are notifications that have
   * been shown to the user but are now in _storage_ waiting to be used in a
   * notification drawer
   */
  const [committed, setCommitted] = useState<Noti[]>([]);

  /**
   * handles parsing Notis to the committed area. If `props.disableCommitArea`
   * is true, the given Noti is not added therefore saving memory
   */
  const handleCommits: Dispatch<SetStateAction<Noti[]>> = useCallback(
    (value) => {
      if (!disableCommitArea) {
        setCommitted((prev) =>
          typeof value === "function" ? value(prev) : value
        );
      } else {
        setCommitted([]);
      }
    },
    [disableCommitArea]
  );

  /**
   * Callback to call during scrolling. Ensures the staged notifications do not
   * overlap with a top navigational bar
   */
  const handleScroll = useCallback(() => {
    if (!hasScrollOffset) return;
    /** Notistack's staging container; absent until a notification is shown. */
    const snackbarContainer = document.querySelector(
      ".notistack-SnackbarContainer"
    );
    if (snackbarContainer) {
      /** Container narrowed to `HTMLElement` so its inline style can be set. */
      const element = snackbarContainer as HTMLElement;

      /** Root element, used for the document's full scroll dimensions. */
      const doc = document.documentElement;
      /** Vertical scroll position, with a fallback for legacy browsers. */
      const scrollY = window.scrollY ?? window.pageYOffset ?? 0;
      /** Horizontal scroll position, with a fallback for legacy browsers. */
      const scrollX = window.scrollX ?? window.pageXOffset ?? 0;

      /** Maximum vertical scroll position of the document. */
      const scrollableY = Math.max(0, doc.scrollHeight - window.innerHeight);
      /** Maximum horizontal scroll position of the document. */
      const scrollableX = Math.max(0, doc.scrollWidth - window.innerWidth);

      // distance (in px) from the current viewport to the document end:
      /** Remaining vertical scroll distance to the document end. */
      const scrollFromBottom = Math.max(0, scrollableY - scrollY);
      /** Remaining horizontal scroll distance to the document's right edge. */
      const scrollFromRight = Math.max(0, scrollableX - scrollX);

      // Vertical (Y) contribution:
      // top: positive translateY while scrollY < offset.top, becomes 0 once reached
      /**
       * Downward shift while the page is scrolled less than `scrollOffset.top` px.
       */
      const topContribution =
        offsetTop !== undefined ? Math.max(0, offsetTop - scrollY) : 0;
      // bottom: we produce a negative translateY while scrollFromBottom < offset.bottom
      // (i.e. when approaching the bottom). The sign is negative to move element upward
      // relative to its normal position when the bottom-constraint is active.
      /**
       * Upward shift (negative) while within `scrollOffset.bottom` px of the
       * document end.
       */
      const bottomContribution =
        offsetBottom !== undefined
          ? -Math.max(0, offsetBottom - scrollFromBottom)
          : 0;

      /** Net vertical shift in px applied to the staging area. */
      const translateY = topContribution + bottomContribution;

      // Horizontal (X) contribution: symmetric using scrollX and scrollFromRight
      /**
       * Rightward shift while the page is scrolled less than `scrollOffset.left` px.
       */
      const leftContribution =
        offsetLeft !== undefined ? Math.max(0, offsetLeft - scrollX) : 0;
      /**
       * Leftward shift (negative) while within `scrollOffset.right` px of the
       * document's right edge.
       */
      const rightContribution =
        offsetRight !== undefined
          ? -Math.max(0, offsetRight - scrollFromRight)
          : 0;

      /** Net horizontal shift in px applied to the staging area. */
      const translateX = leftContribution + rightContribution;

      element.style.transform = `translate(${translateX}px, ${translateY}px)`;
    }
  }, [hasScrollOffset, offsetTop, offsetRight, offsetBottom, offsetLeft]);

  /**
   * Subscribes the `handleScroll()` function to the window "scroll" event. This
   * is to ensure the staged notifications only adjust their height when the
   * navigational bar is visible
   */
  useEventListener("scroll", handleScroll);

  /**
   * Subscribes the `handleScroll()` function to the mutation observer.
   */
  useEffect(() => {
    if (!hasScrollOffset) return;
    /**
     * Re-applies the offset whenever nodes are added, so newly staged
     * notifications are positioned before the next scroll.
     */
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          handleScroll();
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
    };
  }, [hasScrollOffset, handleScroll]);

  /** Context value, stable while the notifications and drawer are unchanged. */
  const contextValue = useMemo(
    () => ({
      committed,
      drawerOpen,
      setCommitted: handleCommits,
      setStaged,
      snackbarRef,
      staged,
      toggleDrawerOpen,
    }),
    [committed, drawerOpen, handleCommits, staged, toggleDrawerOpen]
  );

  return (
    <notiContext.Provider value={contextValue}>
      <SnackbarProvider
        {...snackbarProviderProps}
        Components={{
          info: NotiAlert,
          success: NotiAlert,
          warning: NotiAlert,
          error: NotiAlert,
        }}
        ref={snackbarRef}
      >
        {props.children}
        {!props.disableNotiDrawer && (
          <NotiDrawer
            ModalProps={{
              keepMounted: false,
            }}
            anchor="right"
            open={drawerOpen}
            sx={{
              // App bar is 1300, notistack is 1400, use 1500 to position on top
              // of both
              zIndex: 1500,
              [`& .${drawerClasses.paper}`]: {
                width: { xs: "100%", sm: "400px" },
                backgroundImage: "none",
                borderLeftWidth: "1px",
                borderStyle: "solid",
                borderColor: "divider",
              },
            }}
          />
        )}
      </SnackbarProvider>
    </notiContext.Provider>
  );
}
