"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

function DialogActions() {
  const { alert, confirm, prompt } = useDialogs();

  return (
    <Stack spacing={2} sx={{ alignItems: "center", justifyContent: "center" }}>
      <Button
        fullWidth
        onClick={() => alert("The dialog provider is working.")}
        variant="contained"
      >
        Open alert
      </Button>

      <Button
        fullWidth
        onClick={async () => {
          const confirmed = await confirm(
            "Would you like to continue with this action?"
          );

          console.log("Confirmed:", confirmed);
        }}
        variant="outlined"
      >
        Open confirm
      </Button>

      <Button
        fullWidth
        onClick={async () => {
          const value = await prompt("What is your name?");

          console.log("Prompt result:", value);
        }}
        variant="outlined"
      >
        Open prompt
      </Button>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <DialogActions />
    </DialogsProvider>
  );
}
