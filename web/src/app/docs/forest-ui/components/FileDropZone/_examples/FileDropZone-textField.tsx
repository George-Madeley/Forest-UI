"use client";
import FileDropZone from "@forest/ui/components/FileDropZone";
import TextField from "@mui/material/TextField";
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");

  return (
    <FileDropZone
      accept="text/*,.json,.yaml,.yml,.pem"
      onRead={([result]) => setText(result.data)}
      read="text"
      sx={{ width: "100%", maxWidth: 520 }}
    >
      <TextField
        fullWidth
        helperText="Type here, or drop a text file onto the field."
        label="Configuration"
        multiline
        onChange={(event) => setText(event.target.value)}
        rows={8}
        slotProps={{ htmlInput: { sx: { fontFamily: "monospace" } } }}
        value={text}
      />
    </FileDropZone>
  );
}
