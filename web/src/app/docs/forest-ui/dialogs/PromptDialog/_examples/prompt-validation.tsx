"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

/** Pretends to save the name on a device, which already has a "gateway". */
async function saveName(name: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (name === "gateway") throw new Error("Another device is called gateway.");
}

function RenameExample() {
  const { prompt } = useDialogs();
  const [name, setName] = useState("sensor-1");

  const handleRename = async () => {
    const result = await prompt("Lower-case letters, digits and dashes.", {
      title: "Rename device",
      defaultValue: name,
      validate: (value) =>
        /^[a-z0-9-]+$/.test(value) ? null : "Use a-z, 0-9 and - only.",
      onSubmit: saveName,
    });

    if (result !== null) setName(result);
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button onClick={handleRename} variant="contained">
        Rename
      </Button>

      <Typography color="text.secondary">Device: {name}</Typography>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <RenameExample />
    </DialogsProvider>
  );
}
