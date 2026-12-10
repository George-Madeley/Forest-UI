"use client";
import FileButton from "@forest/ui/components/FileButton";
import UploadIcon from "@mui/icons-material/Upload";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [name, setName] = useState<string>();

  return (
    <>
      <FileButton
        accept=".json,application/json"
        breakpoint="sm"
        icon={<UploadIcon />}
        onFiles={([file]) => setName(file.name)}
        title="Import config"
        variant="contained"
      />
      {name && <Typography>Picked {name}.</Typography>}
    </>
  );
}
