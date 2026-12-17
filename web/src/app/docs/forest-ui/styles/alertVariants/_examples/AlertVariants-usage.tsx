"use client";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack spacing={2}>
      <Alert severity="success" variant="standardOutlined">
        Your changes were saved.
      </Alert>
      <Alert severity="info" variant="standardOutlined">
        A new version is available.
      </Alert>
      <Alert severity="warning" variant="standardOutlined">
        Your session ends in five minutes.
      </Alert>
      <Alert severity="error" variant="standardOutlined">
        The device didn&apos;t respond.
      </Alert>
    </Stack>
  );
}
