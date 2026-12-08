"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

function CloseExample() {
  const { alert, close } = useDialogs();
  const [status, setStatus] = useState("No alert shown yet.");

  const handleOpen = async () => {
    const dialog = alert("This message closes itself after 3 seconds.", {
      title: "Heads up",
    });
    setStatus("The alert is open.");

    const timer = setTimeout(() => close(dialog, undefined), 3000);
    await dialog;
    clearTimeout(timer);

    setStatus("The alert was closed.");
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button onClick={handleOpen} variant="contained">
        Show a self-closing alert
      </Button>
      <Typography color="text.secondary">{status}</Typography>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <CloseExample />
    </DialogsProvider>
  );
}
