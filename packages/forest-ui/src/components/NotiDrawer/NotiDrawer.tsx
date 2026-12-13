"use client";

import ClearAllIcon from "@mui/icons-material/ClearAll";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Drawer, { DrawerProps } from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled, useThemeProps } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useCallback, useId } from "react";

import { Noti } from "../../contexts/notiContext";
import useNoti from "../../hooks/useNoti";
import { mergeClasses } from "../../utils/classes";
import { getNotiSeverity } from "../NotiAlert";
import notiDrawerClasses, {
  NotiDrawerClasses,
  notiDrawerName,
} from "./notiDrawerClasses";

/**
 * Noti drawer props.
 *
 * Extends MUI {@link DrawerProps} and is intended to be used as the default
 * notification drawer UI rendered by `NotiProvider`.
 */
export interface NotiDrawerProps extends Omit<DrawerProps, "classes"> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<NotiDrawerClasses>;
}

/**
 * Themed root wrapper for MUI's `Drawer`.
 */
const NotiDrawerRoot = styled(Drawer, {
  name: notiDrawerName,
  slot: "root",
})({});

/**
 * Main content container within the drawer.
 */
const NotiDrawerContainer = styled(Stack, {
  name: notiDrawerName,
  slot: "container",
})({
  width: "100%",
  height: "100%",
  padding: 8,
  overflow: "hidden",
  justifyContent: "space-between",
});

/**
 * Header row containing close button, title, and layout placeholder.
 */
const NotiDrawerHeader = styled(Stack, {
  name: notiDrawerName,
  slot: "header",
})({
  alignItems: "center",
  justifyContent: "center",
});

/**
 * Primary notifications list container with custom vertical scrollbar styling.
 */
const NotiDrawerList = styled(Stack, {
  name: notiDrawerName,
  slot: "list",
})(({ theme }) => ({
  flexGrow: 1,
  overflowY: "auto",
  "&::-webkit-scrollbar": {
    width: "5px",
  },
  "&::-webkit-scrollbar-track": {
    WebkitBoxShadow: "inset 0 0 6px rgba(0,0,0,0.00)",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: (theme.vars ?? theme).palette.text.disabled,
    borderRadius: "10000px",
  },
}));

/**
 * Empty-state text shown when no committed notifications exist.
 */
const NotiDrawerEmpty = styled(Typography, {
  name: notiDrawerName,
  slot: "empty",
})({
  width: "100%",
  textAlign: "center",
  opacity: 0.9,
});

/**
 * Themed alert item representing a single committed notification.
 */
const NotiDrawerItem = styled(Alert, {
  name: notiDrawerName,
  slot: "item",
})({
  width: "100%",
});

/**
 * Actions container for each notification item.
 */
const NotiDrawerItemActions = styled(Stack, {
  name: notiDrawerName,
  slot: "itemActions",
})({});

/**
 * Footer clear-all button.
 */
const NotiDrawerClearButton = styled(Button, {
  name: notiDrawerName,
  slot: "clearButton",
})({
  width: "100%",
});

/**
 * The default Noti Drawer to display committed notifications.
 *
 * This is included in the `NotiProvider` by default. You can disable its
 * render by setting `disableNotiDrawer` on `NotiProvider` to `true`.
 */
export default function NotiDrawer(inProps: NotiDrawerProps) {
  /** Props merged with theme default props for `notiDrawerName`. */
  const props = useThemeProps({ props: inProps, name: notiDrawerName });
  /** Committed notifications plus the drawer toggle and removal actions. */
  const { committedNoti, toggleDrawerOpen, removeNoti } = useNoti();
  /** Prefix of the ids that link each Close button to its message. */
  const idPrefix = useId();
  /** Id of the title, which names the drawer's dialog. */
  const titleId = `${idPrefix}title`;
  /**
   * Drawer props; `className`, `onClose` and `slotProps.paper` are merged with
   * the defaults.
   */
  const {
    // eslint-disable-next-line react/prop-types
    className,
    // eslint-disable-next-line react/prop-types
    onClose,
    // eslint-disable-next-line react/prop-types
    slotProps,
    // eslint-disable-next-line react/prop-types
    classes: classesProp,
    ...drawerProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(notiDrawerClasses, classesProp);
  /** The consumer's `paper` slot props, as an object or a function. */
  // eslint-disable-next-line react/prop-types
  const paperSlotProps = slotProps?.paper;

  /**
   * Formats a notification's message payload for display in the drawer.
   * Primitive messages are converted into a string and optionally prefixed
   * with a code marker. React-node messages are returned unchanged.
   * @param notification - The notification to format.
   * @returns The renderable formatted notification content.
   */
  const formatNoti = useCallback((notification: Noti) => {
    if (
      typeof notification.message === "string" ||
      typeof notification.message === "number" ||
      typeof notification.message === "boolean"
    ) {
      /** Display text built from the optional code prefix and the message. */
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
    }
    return notification.message;
  }, []);

  return (
    <NotiDrawerRoot
      {...drawerProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      onClose={onClose ?? (() => toggleDrawerOpen(false))}
      slotProps={{
        ...slotProps,
        paper:
          typeof paperSlotProps === "function"
            ? (ownerState) => ({
                "aria-labelledby": titleId,
                ...paperSlotProps(ownerState),
              })
            : { "aria-labelledby": titleId, ...paperSlotProps },
      }}
    >
      <NotiDrawerContainer className={classes.container} spacing={1}>
        <NotiDrawerHeader className={classes.header} direction="row">
          <IconButton
            aria-label="Close notifications"
            className={classes.closeButton}
            onClick={() => toggleDrawerOpen(false)}
            sx={{ alignSelf: "start" }}
          >
            <CloseIcon />
          </IconButton>
          <Typography
            className={classes.title}
            id={titleId}
            sx={{ width: "100%", textAlign: "center" }}
            variant="h6"
          >
            Notifications
          </Typography>
          {/**
           * Does nothing, used to ensure the "Notifications" title remains
           * centered without using absolute positioning.
           */}
          <IconButton
            aria-hidden
            className={classes.titlePlaceholder}
            sx={{ visibility: "hidden" }}
            tabIndex={-1}
          >
            <CloseIcon />
          </IconButton>
        </NotiDrawerHeader>

        <Divider className={classes.dividerTop} />

        <NotiDrawerList className={classes.list} spacing={1}>
          {committedNoti.length === 0 && (
            <NotiDrawerEmpty className={classes.empty}>
              No notifications
            </NotiDrawerEmpty>
          )}

          {committedNoti
            .toSorted((a: Noti, b: Noti) => b.date - a.date)
            .map((noti) => (
              <NotiDrawerItem
                action={
                  <NotiDrawerItemActions
                    className={classes.itemActions}
                    direction="row"
                    spacing={1}
                  >
                    {typeof noti.action === "function"
                      ? noti.action(noti.key)
                      : noti.action}
                    <Button
                      aria-describedby={`${idPrefix}-${noti.key}`}
                      className={classes.itemCloseButton}
                      color="inherit"
                      onClick={() => removeNoti(noti.key)}
                      size="small"
                    >
                      Close
                    </Button>
                  </NotiDrawerItemActions>
                }
                className={classes.item}
                key={noti.key}
                severity={getNotiSeverity(noti.variant)}
              >
                <Stack className={classes.itemBody}>
                  <Typography
                    className={classes.itemMessage}
                    id={`${idPrefix}-${noti.key}`}
                    variant="body2"
                  >
                    {formatNoti(noti)}
                  </Typography>
                  <Typography
                    className={classes.itemTimestamp}
                    variant="caption"
                  >
                    {new Date(noti.date).toLocaleTimeString()}
                  </Typography>
                </Stack>
              </NotiDrawerItem>
            ))}
        </NotiDrawerList>

        <Divider className={classes.dividerBottom} />

        <NotiDrawerClearButton
          className={classes.clearButton}
          disabled={committedNoti.length === 0}
          onClick={() => removeNoti()}
          startIcon={<ClearAllIcon />}
          variant="contained"
        >
          Clear
        </NotiDrawerClearButton>
      </NotiDrawerContainer>
    </NotiDrawerRoot>
  );
}
