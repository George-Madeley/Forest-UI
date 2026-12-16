"use client";

import CloseIcon from "@mui/icons-material/Close";
import Alert, { alertClasses, AlertColor } from "@mui/material/Alert";
import ButtonBase, { buttonBaseClasses } from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled, useThemeProps } from "@mui/material/styles";
import {
  HTMLAttributes,
  MouseEvent,
  ReactNode,
  Ref,
  useCallback,
  useContext,
  useId,
} from "react";

import notiContext, {
  NotiAction,
  NotiKey,
  NotiVariant,
} from "../../contexts/notiContext";
import { mergeClasses } from "../../utils/classes";
import notiAlertClasses, {
  NotiAlertClasses,
  notiAlertName,
} from "./notiAlertClasses";

/**
 * Notification alert props. Other props go to the root element.
 */
export interface NotiAlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "role"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<NotiAlertClasses>;
  /**
   * Key of the notification, passed to `action` and `onClose`.
   */
  notiKey: NotiKey;
  /**
   * The notification's message.
   */
  message: ReactNode;
  /**
   * The severity of the notification. Errors are announced at once
   * (`role="alert"`), the others politely (`role="status"`).
   * @default "info"
   */
  variant?: NotiVariant;
  /**
   * Shown beside the dismiss button.
   */
  action?: NotiAction;
  /**
   * Makes the notification an action area: pressing anywhere on it, or
   * Enter or Space while it has focus, calls this with `notiKey`. The
   * notification lifts and highlights on hover and focus, and its message
   * names the button. `action` and the dismiss button stay buttons of
   * their own. Keep `message` plain text: the area covers it, so a link or
   * button in it can't be pressed. A root `onClick` also hears the press.
   */
  actionArea?: (key: NotiKey) => void;
  /**
   * Called with `notiKey` when the dismiss button is pressed.
   * @default closes the notification on the surrounding `NotiProvider`
   */
  onClose?: (key: NotiKey) => void;
  /** Reference to the root element. */
  ref?: Ref<HTMLDivElement>;
}

/** The built-in variants, which are also `Alert` severities. */
const severities: ReadonlySet<string> = new Set([
  "success",
  "error",
  "warning",
  "info",
]);

/**
 * Whether a variant is one of the built-in ones.
 *
 * @param variant - The variant.
 * @returns True for an `Alert` severity.
 */
function isSeverity(variant: string): variant is AlertColor {
  return severities.has(variant);
}

/**
 * The `Alert` severity, which sets the colour and icon, of a notification
 * variant: the variant itself if it is built in, else `info`.
 *
 * @param variant - The notification's variant.
 * @returns The severity to show it with.
 */
export function getNotiSeverity(variant: NotiVariant | undefined): AlertColor {
  return variant !== undefined && isSeverity(variant) ? variant : "info";
}

/**
 * Themed root element of the `NotiAlert` component.
 */
const NotiAlertRoot = styled("div", {
  name: notiAlertName,
  slot: "root",
})({
  display: "flex",
  width: "20rem",
  maxWidth: "100%",
});

/**
 * Themed wrapper around MUI's `Alert`, used to render the notification
 * message, severity styling, and action area.
 */
const NotiAlertContent = styled(Alert, {
  name: notiAlertName,
  slot: "content",
  /** Keeps `interactive` off the DOM. */
  shouldForwardProp: (prop) => prop !== "interactive",
})<{
  /** Whether the notification is an action area. */
  interactive: boolean;
}>(({ theme }) => ({
  width: "100%",
  // An outlined Alert (e.g. the theme's default variant) has no background.
  [`&.${alertClasses.outlined}`]: {
    backgroundColor: (theme.vars ?? theme).palette.background.paper,
  },
  variants: [
    {
      props: { interactive: true },
      style: {
        position: "relative",
        transition: theme.transitions.create(["box-shadow", "transform"], {
          duration: theme.transitions.duration.shorter,
        }),
        "&:hover, &:focus-within": {
          boxShadow: (theme.vars ?? theme).shadows[8],
          transform: "translateY(-2px)",
        },
        "&:active": { transform: "none" },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover, &:focus-within": { transform: "none" },
        },
        [`& .${notiAlertClasses.actions}`]: { position: "relative", zIndex: 1 },
      },
    },
  ],
}));

/**
 * The button over the whole notification when it is an action area.
 */
const NotiAlertActionArea = styled(ButtonBase, {
  name: notiAlertName,
  slot: "actionArea",
})(({ theme }) => ({
  position: "absolute",
  inset: 0,
  borderRadius: "inherit",
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "inherit",
    backgroundColor: "currentColor",
    opacity: 0,
    pointerEvents: "none",
    transition: theme.transitions.create("opacity", {
      duration: theme.transitions.duration.shortest,
    }),
  },
  "&:hover::after": {
    opacity: (theme.vars ?? theme).palette.action.hoverOpacity,
  },
  [`&.${buttonBaseClasses.focusVisible}`]: {
    outline: "2px solid currentColor",
    outlineOffset: 2,
  },
  [`&.${buttonBaseClasses.focusVisible}::after`]: {
    opacity: (theme.vars ?? theme).palette.action.focusOpacity,
  },
}));

/**
 * Themed wrapper around MUI's `Stack`, used to lay out the notification's
 * action alongside the dismiss button.
 */
const NotiAlertActions = styled(Stack, {
  name: notiAlertName,
  slot: "actions",
})({});

/**
 * Themed wrapper around MUI's `IconButton`, used as the dismiss ("close")
 * control for the notification.
 */
const NotiAlertCloseButton = styled(IconButton, {
  name: notiAlertName,
  slot: "closeButton",
})({});

/**
 * A notification rendered as a themed MUI `Alert`, with an optional action
 * and a dismiss button. `NotiProvider` renders one for each notification.
 * The dismiss button only shows when there is something to close: an
 * `onClose`, or a surrounding `NotiProvider`.
 */
function NotiAlert(inProps: NotiAlertProps) {
  /** Props merged with theme default props for `notiAlertName`. */
  const themedProps = useThemeProps({
    props: inProps,
    name: notiAlertName,
  });
  /** The notification's props; the rest go to the root element. */
  const {
    action,
    actionArea,
    className,
    classes: classesProp,
    message,
    notiKey,
    onClose,
    variant = "info",
    ref,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(notiAlertClasses, classesProp);

  /** Closes the notification on the surrounding provider, if any. */
  const closeNoti = useContext(notiContext)?.closeNoti;
  /** What the dismiss button calls; without one, there is no button. */
  const close = onClose ?? closeNoti;

  /** The message's id, which names the action area. */
  const messageId = useId();

  /**
   * Calls `actionArea` for a press anywhere on the notification but its
   * buttons.
   *
   * @param event - The click.
   */
  const handleActionArea = (event: MouseEvent) => {
    if (
      event.target instanceof Element &&
      event.target.closest(`.${notiAlertClasses.actions}`)
    ) {
      return;
    }
    actionArea?.(notiKey);
  };

  /**
   * Dismisses the notification when the close button is pressed.
   */
  const handleDismiss = useCallback(() => {
    close?.(notiKey);
  }, [close, notiKey]);

  return (
    <NotiAlertRoot
      {...rootProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      ref={ref}
    >
      <NotiAlertContent
        action={
          <NotiAlertActions
            className={classes.actions}
            direction="row"
            // Pressing an action or dismissing isn't a click on the notification.
            onClick={(event) => event.stopPropagation()}
            spacing={1}
          >
            {typeof action === "function" ? action(notiKey) : action}
            {close && (
              <NotiAlertCloseButton
                aria-label="Dismiss notification"
                className={classes.closeButton}
                color="inherit"
                onClick={handleDismiss}
                size="small"
              >
                <CloseIcon />
              </NotiAlertCloseButton>
            )}
          </NotiAlertActions>
        }
        className={classes.content}
        interactive={Boolean(actionArea)}
        onClick={actionArea ? handleActionArea : undefined}
        role={variant === "error" ? "alert" : "status"}
        severity={getNotiSeverity(variant)}
      >
        {actionArea ? (
          <>
            <NotiAlertActionArea
              aria-labelledby={messageId}
              className={classes.actionArea}
            />
            <div id={messageId}>{message}</div>
          </>
        ) : (
          message
        )}
      </NotiAlertContent>
    </NotiAlertRoot>
  );
}

export default NotiAlert;
