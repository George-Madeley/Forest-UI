"use client";
import ToggleForm from "@forest/ui/components/ToggleForm";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import { useState } from "react";

export default function App() {
  const [notifications, setNotifications] = useState(true);
  const [quietHours, setQuietHours] = useState(true);

  return (
    <ToggleForm
      header={
        <FormControlLabel
          control={
            <Switch
              checked={notifications}
              onChange={(_, checked) => setNotifications(checked)}
            />
          }
          label="Enable notifications"
        />
      }
      open={notifications}
      spacing={2}
      variant="sectioned"
    >
      <TextField fullWidth label="Email address" />
      <ToggleForm
        header={
          <FormControlLabel
            control={
              <Switch
                checked={quietHours}
                onChange={(_, checked) => setQuietHours(checked)}
              />
            }
            label="Quiet hours"
          />
        }
        open={quietHours}
        spacing={2}
        variant="sectioned"
      >
        <TextField fullWidth label="From" type="time" />
        <TextField fullWidth label="To" type="time" />
      </ToggleForm>
    </ToggleForm>
  );
}
