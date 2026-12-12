"use client";
import useSsr from "@forest/ui/hooks/useSsr";
import isHtml from "@forest/ui/utils/isHtml";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  // isHtml uses DOMParser, which only exists in the browser.
  const ssr = useSsr();
  const [input, setInput] = useState("<p>Camera <b>offline</b></p>");

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        label="Input"
        multiline
        onChange={(event) => setInput(event.target.value)}
        value={input}
      />
      <Typography sx={{ fontFamily: "monospace" }}>
        isHtml(input): {ssr ? "..." : String(isHtml(input))}
      </Typography>
    </Stack>
  );
}
