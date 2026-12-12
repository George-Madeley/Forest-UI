"use client";
import WeekdayPicker, {
  maskToWeekdays,
  weekdaysToMask,
} from "@forest/ui/components/WeekdayPicker";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  // Monday is 1, Tuesday 2, Wednesday 4 ... Sunday 64: 31 is Monday to Friday.
  const [daysPattern, setDaysPattern] = useState(31);

  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <WeekdayPicker
        color="primary"
        onChange={(_event, value) => setDaysPattern(weekdaysToMask(value))}
        value={maskToWeekdays(daysPattern)}
      />
      <Typography>Stored value: {daysPattern}</Typography>
    </Stack>
  );
}
