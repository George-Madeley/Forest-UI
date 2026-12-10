"use client";
import FileButton from "@forest/ui/components/FileButton";
import ResponsiveButton from "@forest/ui/components/ResponsiveButton";
import UploadIcon from "@mui/icons-material/Upload";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [name, setName] = useState<string>();
  const pick = ([file]: File[]) => setName(file.name);

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <FileButton accept=".json,application/json" onFiles={pick}>
          <IconButton aria-label="Import config">
            <UploadIcon />
          </IconButton>
        </FileButton>
        <FileButton accept=".json,application/json" onFiles={pick}>
          <ResponsiveButton
            breakpoint="sm"
            icon={<UploadIcon />}
            title="Import config"
            variant="contained"
          />
        </FileButton>
      </Stack>
      {name && <Typography>Picked {name}.</Typography>}
    </Stack>
  );
}
