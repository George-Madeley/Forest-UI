"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import type { DialogProps } from "@forest/ui/types/dialogs";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

interface FeedbackPayload {
  title: string;
  description: string;
}

function FeedbackDialog({
  open,
  payload,
  onClose,
  container,
}: DialogProps<FeedbackPayload, string | null>) {
  const [feedback, setFeedback] = useState("");

  const handleClose = (result: string | null) => {
    onClose(result);
  };

  return (
    <Dialog
      container={container}
      fullWidth
      maxWidth="sm"
      onClose={() => handleClose(null)}
      open={open}
    >
      <DialogTitle>{payload.title}</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Typography color="text.secondary">{payload.description}</Typography>

          <TextField
            autoFocus
            fullWidth
            label="Feedback"
            minRows={3}
            multiline
            onChange={(event) => setFeedback(event.target.value)}
            value={feedback}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => handleClose(null)}>Cancel</Button>
        <Button onClick={() => handleClose(feedback)} variant="contained">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}

function CustomDialogExample() {
  const { open } = useDialogs();
  const [result, setResult] = useState<string | null>(null);

  const handleOpen = async () => {
    const feedback = await open(
      FeedbackDialog,
      {
        title: "Give us feedback",
        description: "Tell us what you think about this example.",
      },
      {
        onClose: async (value) => {
          if (value) {
            console.log("Feedback submitted:", value);
          }
        },
      }
    );

    setResult(feedback);
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Typography>
        {result === null
          ? "No feedback submitted."
          : `Submitted feedback: ${result}`}
      </Typography>

      <Button onClick={handleOpen} variant="contained">
        Open custom dialog
      </Button>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <CustomDialogExample />
    </DialogsProvider>
  );
}
