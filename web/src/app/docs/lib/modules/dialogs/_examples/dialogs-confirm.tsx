"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

function ConfirmExample() {
  const { confirm } = useDialogs();
  const [message, setMessage] = useState("No action has been confirmed yet.");

  const handleDelete = async () => {
    const confirmed = await confirm(
      "This action cannot be undone. Do you want to continue?",
      {
        title: "Delete item",
        severity: "error",
      }
    );

    if (confirmed) {
      setMessage("The action was confirmed.");
    } else {
      setMessage("The action was cancelled.");
    }
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <Typography>{message}</Typography>

      <Button
        color="error"
        fullWidth
        onClick={handleDelete}
        variant="contained"
      >
        Delete item
      </Button>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <ConfirmExample />
    </DialogsProvider>
  );
}
