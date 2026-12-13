"use client";

import { drawerClasses } from "@mui/material/Drawer";
import Slide, { SlideProps } from "@mui/material/Slide";
import Snackbar, {
  SnackbarCloseReason,
  SnackbarOrigin,
} from "@mui/material/Snackbar";
import { styled, useThemeProps } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  ComponentType,
  Dispatch,
  PropsWithChildren,
  ReactNode,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import NotiAlert, { NotiAlertProps } from "../../components/NotiAlert";
import NotiDrawer from "../../components/NotiDrawer";
import notiContext, {
  Noti,
  NotiKey,
  NotiVariant,
} from "../../contexts/notiContext";
import useEventListener from "../../hooks/useEventListener";
import useToggle from "../../hooks/useToggle";
import notiProviderClasses, { notiProviderName } from "./notiProviderClasses";

/**
 * Props for the notification provider
 */
export interface NotiProviderProps {
  /**
   * Components that show each variant's notifications on screen, in place of
   * `NotiAlert`, such as one for a variant added with `NotiVariantOverrides`.
   * Each gets `NotiAlertProps` (it needn't pass `ref` on), so it handles
   * `actionArea` itself, rather than spread it onto an element; a variant
   * without one uses `NotiAlert`.
   */
  components?: Partial<Record<NotiVariant, ComponentType<NotiAlertProps>>>;
  /**
   * The most notifications on screen at once. A newer one waits in a queue,
   * and the oldest one on screen that isn't `persist` is closed to make room.
   * @default 3
   */
  maxSnack?: number;
  /**
   * Where the notifications stack on screen. Newer ones are placed further
   * from the edge.
   * @default { vertical: "bottom", horizontal: "left" }
   */
  anchorOrigin?: SnackbarOrigin;
  /**
   * Milliseconds before a notification closes by itself. Hovering or focusing
   * it, or leaving the window, pauses the timer. `null` keeps notifications
   * open; a notification's own `autoHideDuration` or `persist` overrides it.
   * @default 5000
   */
  autoHideDuration?: number | null;
  /**
   * If true, a notification whose message equals one on screen or queued is
   * not shown. It is still committed when `commit` is set.
   * @default false
   */
  preventDuplicate?: boolean;
  /**
   * If true, prevents all notifications from being added the commit area.
   * Toggling the value to true will also erase all notifications in the
   * committed area.
   * @default false
   */
  disableCommitArea?: boolean;
  /**
   * If true, the in-built notification drawer will be disabled and never open
   * @default false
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
 * A notification in the staging area.
 */
interface Snack {
  /** The notification. */
  noti: Noti;
  /** False once it is closing. */
  open: boolean;
  /** True once its enter transition has started. */
  entered: boolean;
  /** Set when it is closed before entering; it closes once it enters. */
  requestClose: boolean;
}

/**
 * The staging area's state.
 */
interface StagingState {
  /** Notifications on screen, oldest first. */
  snacks: Snack[];
  /** Notifications waiting for room, oldest first. */
  queue: Noti[];
}

/**
 * Closes a snack, or asks it to close once it enters: a transition that never
 * started never calls `onExited`.
 *
 * @param snack - The snack to close.
 * @returns The closed snack.
 */
const closeSnack = (snack: Snack): Snack =>
  snack.entered ? { ...snack, open: false } : { ...snack, requestClose: true };

/**
 * Moves queued notifications on screen while there is room.
 *
 * @param state - The staging state.
 * @param maxSnack - The most notifications on screen.
 * @returns The new state.
 */
const processQueue = (state: StagingState, maxSnack: number): StagingState => {
  /** How many queued notifications fit on screen. */
  const room = Math.max(0, maxSnack - state.snacks.length);
  if (room === 0 || state.queue.length === 0) return state;
  return {
    snacks: [
      ...state.snacks,
      ...state.queue.slice(0, room).map((noti) => ({
        noti,
        open: true,
        entered: false,
        requestClose: false,
      })),
    ],
    queue: state.queue.slice(room),
  };
};

/**
 * Closes the oldest notification on screen that isn't `persist`, or the
 * oldest one when all are, unless one is already closing.
 *
 * @param state - The staging state.
 * @returns The new state.
 */
const dismissOldest = (state: StagingState): StagingState => {
  if (state.snacks.some((snack) => !snack.open || snack.requestClose)) {
    return state;
  }
  /** The snack to close. */
  const oldest =
    state.snacks.find((snack) => !snack.noti.persist) ?? state.snacks[0];
  return {
    ...state,
    snacks: state.snacks.map((snack) =>
      snack === oldest ? closeSnack(snack) : snack
    ),
  };
};

/**
 * Formats a notification's message for display: HTML when `html` is set,
 * primitives as text prefixed with the code, other nodes unchanged.
 *
 * @param noti - The notification.
 * @returns The content to render.
 */
const renderMessage = (noti: Noti): ReactNode => {
  if (noti.html && typeof noti.message === "string") {
    return <div dangerouslySetInnerHTML={{ __html: noti.message }} />;
  }
  if (
    typeof noti.message === "string" ||
    typeof noti.message === "number" ||
    typeof noti.message === "boolean"
  ) {
    /** The formatted notification text. */
    let content = "";
    if (noti.code !== undefined && noti.code !== null && noti.code !== "") {
      content += `[Code: ${noti.code}] - `;
    }
    return `${content}${noti.message}`;
  }
  return noti.message;
};

/**
 * Fixed staging area stacking the notifications on screen.
 */
const NotiProviderContainer = styled("div", {
  name: notiProviderName,
  slot: "container",
})<{ ownerState: { anchorOrigin: SnackbarOrigin } }>(
  ({ theme, ownerState: { anchorOrigin } }) => ({
    boxSizing: "border-box",
    display: "flex",
    flexDirection:
      anchorOrigin.vertical === "top" ? "column" : "column-reverse",
    alignItems: {
      left: "flex-start",
      center: "center",
      right: "flex-end",
    }[anchorOrigin.horizontal],
    maxHeight: "100%",
    maxWidth: "calc(100% - 40px)",
    position: "fixed",
    [anchorOrigin.vertical]: 14,
    ...(anchorOrigin.horizontal === "center"
      ? // `translate`, not `transform`, which `scrollOffset` sets inline.
        { left: "50%", translate: "-50% 0" }
      : { [anchorOrigin.horizontal]: 20 }),
    zIndex: (theme.vars ?? theme).zIndex.snackbar,
    // Lets clicks through the gaps; each snack takes them back.
    pointerEvents: "none",
    [theme.breakpoints.down("sm")]: {
      width: "100%",
      maxWidth: "calc(100% - 32px)",
      ...(anchorOrigin.horizontal !== "center" && {
        [anchorOrigin.horizontal]: 16,
      }),
    },
  })
);

/**
 * The `Snackbar` root of each notification, laid out by the container rather
 * than fixed on its own.
 */
const NotiProviderSnack = styled("div", {
  name: notiProviderName,
  slot: "snack",
})({
  maxWidth: "100%",
  padding: "6px 0",
  pointerEvents: "auto",
});

/**
 * Props of {@link NotiSnack}.
 */
interface NotiSnackProps {
  /** Where the notifications stack. */
  anchorOrigin: SnackbarOrigin;
  /** The provider's `components`. */
  components: NotiProviderProps["components"];
  /** The provider's `autoHideDuration`. */
  autoHideDuration: number | null;
  /** The notification. */
  noti: Noti;
  /** False once it is closing. */
  open: boolean;
  /** Closes the notification. */
  onClose: (key: NotiKey) => void;
  /** Called as its enter transition starts. */
  onEnter: (key: NotiKey) => void;
  /** Called once its exit transition has finished. */
  onExited: (noti: Noti) => void;
}

/**
 * A notification on screen: a `NotiAlert` in a `Snackbar`, which hides it
 * after its duration and pauses while it is hovered or focused.
 *
 * @param props - {@link NotiSnackProps}
 * @returns The snackbar.
 */
function NotiSnack(props: NotiSnackProps) {
  /** The notification and its callbacks. */
  const { anchorOrigin, noti, onClose, onEnter, onExited, open } = props;
  /** The app's component for the notification's variant, if any. */
  const Custom = props.components?.[noti.variant ?? "info"];
  /** The props of the component that shows the notification. */
  const alertProps: NotiAlertProps = {
    action: noti.action,
    actionArea: noti.actionArea,
    message: renderMessage(noti),
    notiKey: noti.key,
    onClick: noti.onClick,
    onClose,
    variant: noti.variant,
  };

  /** The snackbar's root, to tell whether Escape was pressed inside it. */
  const rootRef = useRef<HTMLDivElement>(null);
  /** Whether the user asked the system for less motion. */
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  /**
   * Closes on timeout, and on Escape pressed inside the notification, but not
   * on clicks elsewhere: every open snackbar hears Escape on the document,
   * which may be meant for a dialog or menu.
   *
   * @param event - The event.
   * @param reason - Why the snackbar asks to close.
   */
  const handleClose = useCallback(
    (event: unknown, reason: SnackbarCloseReason) => {
      if (reason === "clickaway") return;
      if (
        reason === "escapeKeyDown" &&
        !(
          event instanceof Event &&
          event.target instanceof Node &&
          rootRef.current?.contains(event.target)
        )
      )
        return;
      onClose(noti.key);
    },
    [noti.key, onClose]
  );

  /** Reports that the enter transition started. */
  const handleEnter = useCallback(() => onEnter(noti.key), [noti.key, onEnter]);

  /** Reports that the exit transition finished. */
  const handleExited = useCallback(() => onExited(noti), [noti, onExited]);

  /** The slide, from the edge the notification is anchored to. */
  const transitionProps: Partial<SlideProps> = {
    direction:
      anchorOrigin.horizontal === "left"
        ? "right"
        : anchorOrigin.horizontal === "right"
          ? "left"
          : anchorOrigin.vertical === "top"
            ? "down"
            : "up",
    onEnter: handleEnter,
    onExited: handleExited,
  };

  return (
    <Snackbar
      anchorOrigin={anchorOrigin}
      autoHideDuration={
        noti.persist
          ? null
          : noti.autoHideDuration === undefined
            ? noti.action
              ? null
              : props.autoHideDuration
            : noti.autoHideDuration
      }
      className={notiProviderClasses.snack}
      onClose={handleClose}
      open={open}
      ref={rootRef}
      slotProps={{ transition: transitionProps }}
      slots={{ root: NotiProviderSnack, transition: Slide }}
      {...(reducedMotion && { transitionDuration: 0 })}
    >
      {Custom ? (
        // Slide needs a ref to the element it moves, which an app's component
        // may not pass on.
        <div>
          <Custom {...alertProps} />
        </div>
      ) : (
        <NotiAlert {...alertProps} />
      )}
    </Snackbar>
  );
}

/**
 * Shows notifications, at most `maxSnack` at once and the rest queued, with
 * MUI `Snackbar`s, and lets them be committed to an area that can be shown as
 * a notification drawer. Provides {@link notiContext} for `useNoti`.
 */
export default function NotiProvider(
  inProps: PropsWithChildren<NotiProviderProps>
) {
  /** Props merged with theme default props for `notiProviderName`. */
  const themedProps: PropsWithChildren<NotiProviderProps> = useThemeProps({
    props: inProps,
    name: notiProviderName,
  });
  /** The props, with their defaults. */
  const {
    anchorOrigin = { vertical: "bottom", horizontal: "left" },
    autoHideDuration = 5000,
    children,
    components,
    disableCommitArea = false,
    disableNotiDrawer = false,
    maxSnack = 3,
    preventDuplicate = false,
    scrollOffset,
  } = themedProps;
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

  /** The staging area, which `scrollOffset` moves. */
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * Notifications on screen and waiting for room. They close automatically
   * after a specified duration of time.
   */
  const [staging, setStaging] = useState<StagingState>({
    snacks: [],
    queue: [],
  });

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
   * Shows the notification, or queues it and closes the oldest one to make
   * room.
   */
  const enqueueNoti = useCallback(
    (noti: Noti) => {
      setStaging((prev) => {
        if (
          prev.queue.some(({ key }) => key === noti.key) ||
          prev.snacks.some((snack) => snack.noti.key === noti.key)
        )
          return prev;
        if (
          preventDuplicate &&
          (prev.queue.some(({ message }) => message === noti.message) ||
            prev.snacks.some(
              (snack) =>
                snack.open &&
                !snack.requestClose &&
                snack.noti.message === noti.message
            ))
        ) {
          return prev;
        }
        /** The state with the notification queued. */
        const queued = { ...prev, queue: [...prev.queue, noti] };
        return prev.snacks.length >= maxSnack
          ? dismissOldest(queued)
          : processQueue(queued, maxSnack);
      });
    },
    [maxSnack, preventDuplicate]
  );

  /**
   * Closes the notification with the given key, or all of them and empties
   * the queue.
   */
  const closeNoti = useCallback((key?: NotiKey) => {
    setStaging((prev) => ({
      snacks: prev.snacks.map((snack) =>
        key === undefined || snack.noti.key === key ? closeSnack(snack) : snack
      ),
      queue:
        key === undefined ? [] : prev.queue.filter((noti) => noti.key !== key),
    }));
  }, []);

  /**
   * Marks the snack as entered, closing it if that was asked for meanwhile.
   */
  const handleEnter = useCallback((key: NotiKey) => {
    setStaging((prev) => ({
      ...prev,
      snacks: prev.snacks.map((snack) =>
        snack.noti.key === key
          ? { ...snack, entered: true, open: snack.open && !snack.requestClose }
          : snack
      ),
    }));
  }, []);

  /**
   * Removes the snack once it has left, runs its `onLeave`, and shows the
   * next queued notification.
   */
  const handleExited = useCallback(
    (noti: Noti) => {
      noti.onLeave?.();
      setStaging((prev) => {
        /** The state without the snack, with the queue moved up. */
        const next = processQueue(
          {
            ...prev,
            snacks: prev.snacks.filter((snack) => snack.noti.key !== noti.key),
          },
          maxSnack
        );
        return next.queue.length > 0 ? dismissOldest(next) : next;
      });
    },
    [maxSnack]
  );

  /**
   * Callback to call during scrolling. Ensures the staged notifications do not
   * overlap with a top navigational bar
   */
  const handleScroll = useCallback(() => {
    /** The staging area. */
    const element = containerRef.current;
    if (!element) return;
    if (!hasScrollOffset) {
      element.style.transform = "";
      return;
    }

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
  }, [hasScrollOffset, offsetTop, offsetRight, offsetBottom, offsetLeft]);

  /**
   * Subscribes the `handleScroll()` function to the window "scroll" event. This
   * is to ensure the staged notifications only adjust their height when the
   * navigational bar is visible
   */
  useEventListener("scroll", handleScroll);

  /**
   * Applies the offsets now, and again whenever the page changes, as its size
   * sets the bottom and right offsets.
   */
  useEffect(() => {
    handleScroll();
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

  /** Notifications on screen, then those waiting. */
  const staged = useMemo(
    () => [...staging.snacks.map(({ noti }) => noti), ...staging.queue],
    [staging]
  );

  /** Context value, stable while the notifications and drawer are unchanged. */
  const contextValue = useMemo(
    () => ({
      closeNoti,
      committed,
      drawerOpen,
      enqueueNoti,
      setCommitted: handleCommits,
      staged,
      toggleDrawerOpen,
    }),
    [
      closeNoti,
      committed,
      drawerOpen,
      enqueueNoti,
      handleCommits,
      staged,
      toggleDrawerOpen,
    ]
  );

  return (
    <notiContext.Provider value={contextValue}>
      {children}
      <NotiProviderContainer
        className={notiProviderClasses.container}
        ownerState={{ anchorOrigin }}
        ref={containerRef}
      >
        {staging.snacks.map(({ noti, open }) => (
          <NotiSnack
            anchorOrigin={anchorOrigin}
            autoHideDuration={autoHideDuration}
            components={components}
            key={noti.key}
            noti={noti}
            onClose={closeNoti}
            onEnter={handleEnter}
            onExited={handleExited}
            open={open}
          />
        ))}
      </NotiProviderContainer>
      {!disableNotiDrawer && (
        <NotiDrawer
          ModalProps={{
            keepMounted: false,
          }}
          anchor="right"
          open={drawerOpen}
          sx={{
            // App bar is 1300 and snackbars 1400: 1500 shows on top of both.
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
    </notiContext.Provider>
  );
}
