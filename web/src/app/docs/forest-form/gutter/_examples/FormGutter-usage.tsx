"use client";
import FormGutter from "@forest/form/components/FormGutter";
import { FieldSeverity } from "@forest/form/components/FormHelperText";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import FormControlLabel from "@mui/material/FormControlLabel";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [active, setActive] = useState(true);
  const [severity, setSeverity] = useState<FieldSeverity | "">("");
  const [position, setPosition] = useState<"left" | "right">("left");

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <FormControlLabel
          control={
            <Switch
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
            />
          }
          label="Active"
        />
        <TextField
          label="Severity"
          onChange={(event) =>
            setSeverity(event.target.value as FieldSeverity | "")
          }
          select
          size="small"
          sx={{ minWidth: 140 }}
          value={severity}
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="error">Error</MenuItem>
          <MenuItem value="warning">Warning</MenuItem>
          <MenuItem value="info">Info</MenuItem>
          <MenuItem value="success">Success</MenuItem>
        </TextField>
        <TextField
          label="Position"
          onChange={(event) =>
            setPosition(event.target.value as "left" | "right")
          }
          select
          size="small"
          sx={{ minWidth: 120 }}
          value={position}
        >
          <MenuItem value="left">Left</MenuItem>
          <MenuItem value="right">Right</MenuItem>
        </TextField>
      </Stack>
      <FormGutter
        active={active}
        position={position}
        severity={severity || undefined}
      >
        <Card variant="outlined">
          <CardContent>
            <Typography variant="subtitle1">Schedule</Typography>
            <Typography color="text.secondary" variant="body2">
              Weekdays, 08:00 to 18:00
            </Typography>
          </CardContent>
        </Card>
      </FormGutter>
    </Stack>
  );
}
