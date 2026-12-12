"use client";
import WeekdayPicker from "@forest/ui/components/WeekdayPicker";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
      <WeekdayPicker defaultValue={["saturday", "sunday"]} locale="en-GB" />
      <WeekdayPicker
        defaultValue={["saturday", "sunday"]}
        firstDay="sunday"
        locale="en-US"
      />
      <WeekdayPicker
        defaultValue={["saturday", "sunday"]}
        locale="fr-FR"
        size="small"
      />
    </Stack>
  );
}
