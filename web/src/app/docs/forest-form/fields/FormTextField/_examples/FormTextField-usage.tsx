"use client";
import FormTextField from "@forest/form/components/FormTextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface DeviceForm {
  hostname: string;
  description: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<DeviceForm>({
    defaultValues: { hostname: "", description: "" },
  });

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit((data) => alert(`Saved ${data.hostname}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormTextField
        control={control}
        info="Other devices see this name on the network."
        label="Hostname"
        name="hostname"
        rules={{
          required: "Enter a hostname",
          pattern: {
            value: /^[a-z0-9-]+$/,
            message: "Use lower-case letters, digits and hyphens",
          },
        }}
        size="small"
      />
      <FormTextField
        control={control}
        helperText="Optional"
        info="Shown to anyone who browses the devices."
        label="Description"
        labelAlign="start"
        minRows={2}
        multiline
        name="description"
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
