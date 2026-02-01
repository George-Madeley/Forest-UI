"use client";

import { drawerClasses } from "@mui/material/Drawer";
import { SnackbarProvider, SnackbarProviderProps } from "notistack";
import {
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import NotiAlert from "../components/NotiAlert";
import NotiDrawer from "../components/NotiDrawer";
import notiContext, { Noti } from "../contexts/notiContext";
import useEventListener from "../hooks/useEventListener";
import useToggle from "../hooks/useToggle";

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
    top?: number;
    right?: number;
    bottom?: number;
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
    const snackbarContainer = document.querySelector(
      ".notistack-SnackbarContainer"
    );
    if (snackbarContainer) {
      const element = snackbarContainer as HTMLElement;

      const doc = document.documentElement;
      const scrollY = window.scrollY ?? window.pageYOffset ?? 0;
      const scrollX = window.scrollX ?? window.pageXOffset ?? 0;

      const scrollableY = Math.max(0, doc.scrollHeight - window.innerHeight);
      const scrollableX = Math.max(0, doc.scrollWidth - window.innerWidth);

      // distance (in px) from the current viewport to the document end:
      const scrollFromBottom = Math.max(0, scrollableY - scrollY);
      const scrollFromRight = Math.max(0, scrollableX - scrollX);

      // Vertical (Y) contribution:
      // top: positive translateY while scrollY < offset.top, becomes 0 once reached
      const topContribution =
        scrollOffset?.top !== undefined
          ? Math.max(0, scrollOffset.top - scrollY)
          : 0;
      // bottom: we produce a negative translateY while scrollFromBottom < offset.bottom
      // (i.e. when approaching the bottom). The sign is negative to move element upward
      // relative to its normal position when the bottom-constraint is active.
      const bottomContribution =
        scrollOffset?.bottom !== undefined
          ? -Math.max(0, scrollOffset.bottom - scrollFromBottom)
          : 0;

      const translateY = topContribution + bottomContribution;

      // Horizontal (X) contribution: symmetric using scrollX and scrollFromRight
      const leftContribution =
        scrollOffset?.left !== undefined
          ? Math.max(0, scrollOffset.left - scrollX)
          : 0;
      const rightContribution =
        scrollOffset?.right !== undefined
          ? -Math.max(0, scrollOffset.right - scrollFromRight)
          : 0;

      const translateX = leftContribution + rightContribution;

      element.style.transform = `translate(${translateX}px, ${translateY}px)`;
    }
  }, [scrollOffset]);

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
  }, [handleScroll]);

  return (
    <notiContext.Provider
      value={{
        committed,
        drawerOpen,
        setCommitted: handleCommits,
        setStaged,
        snackbarRef,
        staged,
        toggleDrawerOpen,
      }}
    >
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
