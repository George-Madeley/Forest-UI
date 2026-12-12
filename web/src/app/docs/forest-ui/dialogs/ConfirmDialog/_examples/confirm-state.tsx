"use client";

import useDialogs from "@forest/ui/hooks/useDialogs";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

function DeleteExample() {
  const { confirm } = useDialogs();
  const [outcome, setOutcome] = useState("Nothing deleted yet.");

  const handleDelete = async () => {
    const choice = await confirm(
      ({ state, setState }) => (
        <Stack>
          <Typography>Delete the recording?</Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={state.deleteFiles}
                onChange={(event) =>
                  setState({ deleteFiles: event.target.checked })
                }
              />
            }
            label="Also delete its files"
          />
        </Stack>
      ),
      {
        initialState: { deleteFiles: false },
        okText: "Delete",
        severity: "error",
      }
    );

    if (choice === null) setOutcome("Cancelled.");
    else
      setOutcome(choice.deleteFiles ? "Deleted with its files." : "Deleted.");
  };

  return (
    <Stack spacing={2} sx={{ alignItems: "center" }}>
      <Button color="error" onClick={handleDelete} variant="contained">
        Delete recording
      </Button>

      <Typography color="text.secondary">{outcome}</Typography>
    </Stack>
  );
}

export default function App() {
  return (
    <DialogsProvider>
      <DeleteExample />
    </DialogsProvider>
  );
}
