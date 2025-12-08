import { useCallback } from "react";

import ClearAllIcon from "@mui/icons-material/ClearAll";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Drawer, { DrawerProps } from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { Noti } from "../contexts/notiContext";
import { useNoti } from "../hooks";

/**
 * The default Noti Drawer to display the committed Noti.
 *
 * This is included in the `NotiProvider` by default. You can disable its render
 * by setting the `disableNotiDrawer` of the `NotiProvider` to true.
 * @returns
 */
export default function NotiDrawer(props: DrawerProps) {
  const { committedNoti, toggleDrawerOpen, removeNoti, clearNoti } = useNoti();

  /**
   * Formats the notification for the notification drawer
   */
  const formatNoti = useCallback((notification: Noti) => {
    if (
      typeof notification.message === "string" ||
      typeof notification.message === "number" ||
      typeof notification.message === "boolean"
    ) {
      let content = "";
      if (notification.options.code) {
        content += `[Code: ${notification.options.code ?? -1}] - `;
      }
      content += `${notification.message}`;
      return content;
    } else {
      return notification.message;
    }
  }, []);

  return (
    <Drawer {...props}>
      <Stack
        sx={{ width: "100%", height: "100%", p: 1, overflow: "hidden" }}
        justifyContent="space-between"
        gap={1}
      >
        <Stack direction="row" justifyContent="center" alignItems="center">
          <IconButton
            onClick={() => toggleDrawerOpen(false)}
            sx={{ alignSelf: "start" }}
          >
            <CloseIcon />
          </IconButton>
          <Typography sx={{ width: "100%" }} textAlign="center" variant="h6">
            Notifications
          </Typography>
          {/**
           * Does nothing, used to ensure the "Notification" title
           * remains in the center without using position absolute
           */}
          <IconButton sx={{ visibility: "hidden" }}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <Divider />
        <Stack
          gap={1}
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            "&::-webkit-scrollbar": {
              width: "5px",
            },
            "&::-webkit-scrollbar-track": {
              WebkitBoxShadow: "inset 0 0 6px rgba(0,0,0,0.00)",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "text.disabled",
              borderRadius: "10000px",
            },
          }}
        >
          {committedNoti.length === 0 && (
            <Typography
              sx={{ width: "100%", textAlign: "center", opacity: 0.9 }}
            >
              No notifications
            </Typography>
          )}
          {committedNoti
            .toSorted((a: Noti, b: Noti) => b.date - a.date)
            .map((noti) => (
              <Alert
                key={noti.id}
                action={
                  <Stack direction="row" gap={1}>
                    {typeof noti.options.action === "function"
                      ? noti.options.action(noti.id)
                      : noti.options.action}
                    <Button
                      color="inherit"
                      onClick={() => removeNoti(noti.id)}
                      size="small"
                    >
                      Close
                    </Button>
                  </Stack>
                }
                severity={
                  noti.options.variant === "default"
                    ? "success"
                    : noti.options.variant
                }
                sx={{ width: "100%" }}
              >
                <Stack>
                  <Typography variant="body2">{formatNoti(noti)}</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    {new Date(noti.date).toLocaleTimeString("en-US")}
                  </Typography>
                </Stack>
              </Alert>
            ))}
        </Stack>
        <Divider />
        <Button
          disabled={committedNoti.length === 0}
          onClick={() => clearNoti()}
          startIcon={<ClearAllIcon />}
          sx={{ width: "100%" }}
          variant="contained"
        >
          Clear
        </Button>
      </Stack>
    </Drawer>
  );
}

