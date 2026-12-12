"use client";
import WeekdayPicker from "@forest/ui/components/WeekdayPicker";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
      <WeekdayPicker
        dayFormat="narrow"
        defaultValue={["friday"]}
        locale="en-GB"
        variant="circles"
      />
      <WeekdayPicker
        dayFormat="short"
        defaultValue={["friday"]}
        locale="en-GB"
        variant="circles"
      />
      <WeekdayPicker
        dayFormat="long"
        defaultValue={["friday"]}
        locale="en-GB"
        size="small"
        variant="circles"
      />
    </Stack>
  );
}
