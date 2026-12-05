"use client";
import useClipboard from "@forest/ui/hooks/useClipboard";
import CheckIcon from "@mui/icons-material/Check";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("npm install @forest/ui");
  const { canCopy, copied, copy } = useClipboard();

  return (
    <Stack spacing={1} sx={{ width: "100%", maxWidth: "600px" }}>
      <Stack direction="row" spacing={1}>
        <TextField
          fullWidth
          label="Text to copy"
          onChange={(event) => setText(event.target.value)}
          size="small"
          value={text}
        />
        <Button
          disabled={!canCopy}
          onClick={() => copy(text)}
          startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
          sx={{ flexShrink: 0 }}
          variant="outlined"
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      </Stack>
      {!canCopy && (
        <Typography color="text.secondary" variant="body2">
          Copying needs HTTPS or localhost.
        </Typography>
      )}
    </Stack>
  );
}
