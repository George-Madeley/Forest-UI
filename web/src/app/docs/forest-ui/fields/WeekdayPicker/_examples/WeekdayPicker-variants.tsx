"use client";
import WeekdayPicker from "@forest/ui/components/WeekdayPicker";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <WeekdayPicker color="primary" defaultValue={["monday", "wednesday"]} />
      <WeekdayPicker defaultValue={["monday", "wednesday"]} variant="circles" />
      <WeekdayPicker
        defaultValue={["monday", "wednesday"]}
        fullWidth
        variant="checkboxes"
      />
    </Stack>
  );
}
