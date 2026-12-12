"use client";
import FileButton from "@forest/ui/components/FileButton";
import { readFile, type ReadFileAs } from "@forest/ui/utils/files";
import UploadIcon from "@mui/icons-material/Upload";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [as, setAs] = useState<ReadFileAs>("text");
  const [output, setOutput] = useState("");

  const handleFiles = async ([file]: File[]) => {
    const contents = await readFile(file, as);
    if (contents instanceof ArrayBuffer) {
      setOutput(`${contents.byteLength} bytes`);
    } else {
      setOutput(
        contents.length > 200 ? `${contents.slice(0, 200)}...` : contents
      );
    }
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <ToggleButtonGroup
        aria-label="Read as"
        exclusive
        onChange={(_, value: ReadFileAs | null) => value && setAs(value)}
        size="small"
        value={as}
      >
        <ToggleButton value="text">text</ToggleButton>
        <ToggleButton value="dataUrl">dataUrl</ToggleButton>
        <ToggleButton value="arrayBuffer">arrayBuffer</ToggleButton>
      </ToggleButtonGroup>
      <FileButton onFiles={handleFiles}>
        <Button startIcon={<UploadIcon />} variant="contained">
          Pick a file
        </Button>
      </FileButton>
      <Typography
        role="status"
        sx={{ fontFamily: "monospace", wordBreak: "break-all" }}
      >
        {output}
      </Typography>
    </Stack>
  );
}
