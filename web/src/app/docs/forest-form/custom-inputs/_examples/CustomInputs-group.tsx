"use client";
import FormController, {
  focusFirstInput,
} from "@forest/form/components/FormController";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";

interface QuietHours {
  from: string;
  to: string;
}

interface ScheduleForm {
  quiet: QuietHours;
}

export default function App() {
  const { control, handleSubmit } = useForm<ScheduleForm>({
    defaultValues: { quiet: { from: "22:00", to: "07:00" } },
  });

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit((data) =>
        alert(`Quiet from ${data.quiet.from} to ${data.quiet.to}`)
      )}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormController
        control={control}
        group
        helperText="Notifications wait until the end"
        info="Times are in the device's time zone."
        label="Quiet hours"
        name="quiet"
        render={({ field, ids, describedBy, error, severity, disabled }) => (
          <Stack
            aria-describedby={describedBy}
            aria-labelledby={ids.labelId}
            direction="row"
            ref={focusFirstInput(field.ref)}
            role="group"
            spacing={1}
          >
            {(["from", "to"] as const).map((end) => (
              <TextField
                color={severity}
                disabled={disabled}
                error={error}
                key={end}
                label={end === "from" ? "From" : "To"}
                onBlur={() => field.onBlur()}
                onChange={(event) =>
                  field.onChange({ ...field.value, [end]: event.target.value })
                }
                size="small"
                type="time"
                value={field.value[end]}
              />
            ))}
          </Stack>
        )}
        rules={{
          validate: ({ from, to }) =>
            from !== to || "Quiet hours need a start and an end",
        }}
      />
      <Button sx={{ alignSelf: "start" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
