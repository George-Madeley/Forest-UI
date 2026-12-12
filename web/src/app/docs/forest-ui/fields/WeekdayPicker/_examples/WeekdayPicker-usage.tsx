"use client";
import WeekdayPicker, { Weekday } from "@forest/ui/components/WeekdayPicker";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [days, setDays] = useState<Weekday[]>(["monday", "wednesday"]);

  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <WeekdayPicker
        color="primary"
        onChange={(_event, value) => setDays(value)}
        value={days}
      />
      <Typography>Selected: {days.join(", ") || "none"}</Typography>
    </Stack>
  );
}
