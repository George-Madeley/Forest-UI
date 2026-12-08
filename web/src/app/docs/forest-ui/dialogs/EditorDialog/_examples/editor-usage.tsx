"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

const initial = `{
  "name": "camera-01",
  "fps": 25
}`;

function validateJson(text: string) {
  try {
    JSON.parse(text);
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : "Invalid JSON";
  }
}

function ConfigExample() {
  const dialogs = useDialogs();
  const [config, setConfig] = useState(initial);

  const handleEdit = async () => {
    const edited = await dialogs.edit(config, {
      title: "Camera configuration",
      msg: "The configuration is applied when you save it.",
      validate: validateJson,
      okText: "Save",
    });
    if (edited !== null) setConfig(edited);
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button onClick={handleEdit} variant="contained">
        Edit configuration
      </Button>
      <Typography
        component="pre"
        sx={{ fontFamily: "monospace", m: 0 }}
        variant="body2"
      >
        {config}
      </Typography>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <ConfigExample />
    </DialogsProvider>
  );
}
