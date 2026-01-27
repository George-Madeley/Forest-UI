"use client";

import { CustomContentProps, SnackbarContent, useSnackbar } from "notistack";
import { forwardRef, useCallback } from "react";

import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

/**
 * Notification alert component. A custom replacement for Notistack snackbar
 * component
 */
const NotiAlert = forwardRef<HTMLDivElement, CustomContentProps>(
  function Noti(props, ref) {
    const { closeSnackbar } = useSnackbar();

    /**
     * Displays the notification when the close button is pressed
     */
    const handleDismiss = useCallback(() => {
      closeSnackbar(props.id);
    }, [props.id, closeSnackbar]);

    return (
      <SnackbarContent ref={ref} style={{ width: "20rem" }}>
        <Alert
          action={
            <Stack direction="row" gap={1}>
              {typeof props.action === "function"
                ? props.action(props.id)
                : props.action}
              <IconButton color="inherit" onClick={handleDismiss} size="small">
                <CloseIcon />
              </IconButton>
            </Stack>
          }
          severity={props.variant === "default" ? "info" : props.variant}
          sx={{ width: "100%" }}
        >
          {props.message}
        </Alert>
      </SnackbarContent>
    );
  }
);

export default NotiAlert;
