"use client";
import useDownload from "@forest/ui/hooks/useDownload";
import DownloadProvider from "@forest/ui/providers/DownloadProvider";
import DownloadIcon from "@mui/icons-material/Download";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { MemoryRouter } from "react-router";

function Notes() {
  const download = useDownload();
  const [text, setText] = useState("Camera 1: online\nCamera 2: offline");

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        label="Notes"
        multiline
        onChange={(event) => setText(event.target.value)}
        value={text}
      />
      <Button
        onClick={() =>
          download(new Blob([text], { type: "text/plain" }), "notes.txt")
        }
        startIcon={<DownloadIcon />}
        variant="contained"
      >
        Download notes.txt
      </Button>
    </Stack>
  );
}

export default function App() {
  // DownloadProvider renders a React Router link, so it needs a router.
  return (
    <MemoryRouter>
      <DownloadProvider>
        <Notes />
      </DownloadProvider>
    </MemoryRouter>
  );
}
