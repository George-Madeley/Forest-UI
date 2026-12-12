"use client";
import useLoading from "@forest/ui/hooks/useLoading";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [saving, save] = useLoading(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSavedAt(new Date().toLocaleTimeString());
  });

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button loading={saving} onClick={save} variant="contained">
        Save settings
      </Button>
      <Typography role="status">
        {savedAt ? `Saved at ${savedAt}` : "Not saved yet"}
      </Typography>
    </Stack>
  );
}
