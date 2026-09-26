"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

function PromptExample() {
  const { prompt } = useDialogs();
  const [name, setName] = useState<string | null>(null);

  const handlePrompt = async () => {
    const result = await prompt("What should we call you?", {
      title: "Enter your name",
    });

    setName(result);
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <Button onClick={handlePrompt} variant="contained">
        Enter name
      </Button>

      <Typography color="text.secondary">
        {name === null ? "No name entered." : `Hello, ${name}!`}
      </Typography>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <PromptExample />
    </DialogsProvider>
  );
}
