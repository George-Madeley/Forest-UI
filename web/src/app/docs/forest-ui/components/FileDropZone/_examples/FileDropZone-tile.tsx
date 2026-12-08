"use client";
import FileDropZone from "@forest/ui/components/FileDropZone";
import Alert from "@mui/material/Alert";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import { useState } from "react";

export default function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [rejected, setRejected] = useState<File[]>([]);

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 420 }}>
      <FileDropZone
        accept="image/*,.pdf"
        multiple
        onFiles={(accepted) => {
          setFiles((previous) => [...previous, ...accepted]);
          setRejected([]);
        }}
        onReject={setRejected}
      />
      {rejected.length > 0 && (
        <Alert severity="warning">
          Only images and PDFs: skipped{" "}
          {rejected.map((file) => file.name).join(", ")}.
        </Alert>
      )}
      <List dense>
        {files.map((file, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={file.name}
              secondary={`${Math.ceil(file.size / 1024)} KB`}
            />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
