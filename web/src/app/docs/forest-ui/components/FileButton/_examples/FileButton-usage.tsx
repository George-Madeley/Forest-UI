"use client";
import FileButton from "@forest/ui/components/FileButton";
import UploadIcon from "@mui/icons-material/Upload";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState<{
    severity: "success" | "error";
    text: string;
  } | null>(null);

  const handleFiles = async ([file]: File[]) => {
    try {
      const config: unknown = JSON.parse(await file.text());
      const keys =
        config && typeof config === "object" ? Object.keys(config) : [];
      setMessage({
        severity: "success",
        text: `Imported ${file.name}: ${keys.join(", ") || "no settings"}.`,
      });
    } catch {
      setMessage({ severity: "error", text: `${file.name} isn't valid JSON.` });
    }
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <FileButton accept=".json,application/json" onFiles={handleFiles}>
        <Button startIcon={<UploadIcon />} variant="contained">
          Import config
        </Button>
      </FileButton>
      {message && <Alert severity={message.severity}>{message.text}</Alert>}
    </Stack>
  );
}
