"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

function AlertExample() {
  const { alert } = useDialogs();

  const handleOpenAlert = async () => {
    await alert(
      <Typography>Your changes have been saved successfully.</Typography>,
      {
        title: "Changes saved",
      }
    );

    console.log("The alert dialog was closed.");
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <Typography>
        Use <code>alert</code> when the user only needs to acknowledge a
        message.
      </Typography>

      <Button fullWidth onClick={handleOpenAlert} variant="contained">
        Show alert
      </Button>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <AlertExample />
    </DialogsProvider>
  );
}
