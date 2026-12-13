"use client";
import FormWeekdayPicker from "@forest/form/components/FormWeekdayPicker";
import type { Weekday } from "@forest/ui/components/WeekdayPicker";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface ScheduleForm {
  days: Weekday[];
}

export default function App() {
  const { control, handleSubmit } = useForm<ScheduleForm>({
    defaultValues: { days: ["monday", "wednesday", "friday"] },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit((data) =>
        alert(`Runs on ${data.days.join(", ")}`)
      )}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormWeekdayPicker
        control={control}
        helperText="The backup runs at midnight on these days"
        info="Days follow the device's time zone."
        label="Days"
        name="days"
        rules={{ validate: (days) => days.length > 0 || "Pick a day" }}
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
