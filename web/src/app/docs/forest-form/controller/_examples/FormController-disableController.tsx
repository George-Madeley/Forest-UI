"use client";
import FormTextField from "@forest/form/components/FormTextField";
import Stack from "@mui/material/Stack";
import { useState } from "react";

export default function App() {
  const [note, setNote] = useState("");

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormTextField
        disableController
        helperText={`${note.length} / 80`}
        info="Kept with the device's settings."
        label="Note"
        name="note"
        onChange={(event) => setNote(event.target.value.slice(0, 80))}
        size="small"
        value={note}
      />
    </Stack>
  );
}
