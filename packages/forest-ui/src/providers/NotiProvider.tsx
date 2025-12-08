import { SnackbarProvider, SnackbarProviderProps } from "notistack";
import { useCallback, useEffect, useRef, useState } from "react";

import NotiAlert from "../components/NotiAlert";
import NotiDrawer from "../components/NotiDrawer";
import notiContext, { Noti } from "../contexts/notiContext";
import useEventListener from "../hooks/useEventListener";
import useToggle from "../hooks/useToggle";
import { drawerClasses } from "@mui/material/Drawer";

/**
 * Props for the notification provider
 */
interface NotiProviderProps extends SnackbarProviderProps {
  /**
   * Height offset from the top nav bar. Used if you want to ensure
   * notifications do not appear over the top nav bar.
   */
  navbarHeight?: number;
  /**
   * If true, the in-built notification drawer will be disabled and never open
   */
  disableNotiDrawer?: boolean;
}

/**
 * A component built on top of Notistack that allows the user to commit
 * notifications to a area that can alter be used as a notification drawer.
 */
export default function NotiProvider(props: NotiProviderProps) {
  /**
   * Reference to the Notistack Snackbar provider component
   */
  const snackbarRef = useRef<SnackbarProvider>(null);

  /**
   * Filters out all of the props not apart of the Notistack Snackbar provider
   * props
   */
  const { navbarHeight = 0, ...snackbarProviderProps } = props;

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
   * Callback to call during scrolling. Ensures the staged notifications do not
   * overlap with a top navigational bar
   */
  const handleScroll = useCallback(() => {
    const snackbarContainer = document.querySelector(
      ".notistack-SnackbarContainer"
    );
    if (snackbarContainer) {
      if (window.scrollY > navbarHeight) {
        (snackbarContainer as HTMLElement).style.transform =
          `translateY(${0}px)`;
      } else {
        (snackbarContainer as HTMLElement).style.transform = `translateY(${
          navbarHeight - window.scrollY
        }px)`;
      }
    }
  }, [navbarHeight]);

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
        snackbarRef,
        staged,
        committed,
        setStaged,
        setCommitted,
        drawerOpen,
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
            open={drawerOpen}
            anchor="right"
            ModalProps={{
              keepMounted: false,
            }}
            sx={{
              // App bar is 1300, notistack is 1400, use 1500 to position on top
              // of both
              zIndex: 1500,
              [`& .${drawerClasses.paper}`]: {
                minWidth: { xs: "100%", sm: "400px" },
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
