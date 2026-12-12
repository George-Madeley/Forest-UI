"use client";
import OtpField from "@forest/ui/components/OtpField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from "react";

export default function App() {
  const [copied, setCopied] = useState(false);

  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <Button
        onClick={() =>
          navigator.clipboard.writeText("123 456").then(() => setCopied(true))
        }
        variant="outlined"
      >
        {copied ? "Copied 123 456" : "Copy 123 456"}
      </Button>
      <OtpField
        helperText="Paste into any box: the space is ignored"
        label="Code"
      />
    </Stack>
  );
}
