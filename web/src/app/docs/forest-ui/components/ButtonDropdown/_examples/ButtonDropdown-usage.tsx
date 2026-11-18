"use client";
import ButtonDropdown from "@forest/ui/components/ButtonDropdown";
import PrintIcon from "@mui/icons-material/Print";
import SaveIcon from "@mui/icons-material/Save";
import ShareIcon from "@mui/icons-material/Share";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [lastRun, setLastRun] = useState<string>("Nothing yet");

  return (
    <Stack spacing={2}>
      <ButtonDropdown
        options={[
          {
            label: "Save",
            icon: <SaveIcon />,
            onSelect: () => setLastRun("Save"),
          },
          {
            label: "Print",
            icon: <PrintIcon />,
            onSelect: () => setLastRun("Print"),
          },
          {
            label: "Share",
            icon: <ShareIcon />,
            onSelect: () => setLastRun("Share"),
          },
        ]}
      />
      <Typography>Last run: {lastRun}</Typography>
    </Stack>
  );
}
