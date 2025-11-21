import { CustomContentProps, SnackbarContent, useSnackbar } from "notistack";
import { forwardRef, useCallback } from "react";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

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
              <Button color="inherit" onClick={handleDismiss} size="small">
                Close
              </Button>
            </Stack>
          }
          severity={props.variant === "default" ? "success" : props.variant}
          sx={{ width: "100%" }}
        >
          {props.message}
        </Alert>
      </SnackbarContent>
    );
  }
);

export default NotiAlert;
