"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

// Stands in for a real upload: 20 chunks, 150 ms each.
async function fakeUpload(
  onProgress: (percent: number) => void,
  signal: AbortSignal
) {
  for (let chunk = 1; chunk <= 20; chunk++) {
    await new Promise((resolve) => setTimeout(resolve, 150));
    signal.throwIfAborted();
    onProgress(chunk * 5);
  }
  return "firmware-2.4.1.bin";
}

function UploadExample() {
  const dialogs = useDialogs();
  const [status, setStatus] = useState("Nothing uploaded yet.");

  const handleUpload = async () => {
    const file = await dialogs.progress(
      (report, signal) => fakeUpload(report, signal),
      {
        title: "Uploading firmware",
        msg: "Keep this page open until the upload finishes.",
        cancellable: true,
      }
    );
    setStatus(file === null ? "Upload cancelled." : `Uploaded ${file}.`);
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button onClick={handleUpload} variant="contained">
        Upload firmware
      </Button>
      <Typography color="text.secondary">{status}</Typography>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <UploadExample />
    </DialogsProvider>
  );
}
