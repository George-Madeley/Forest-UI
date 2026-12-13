"use client";
import FormTextField from "@forest/form/components/FormTextField";
import useFormSeverity from "@forest/form/hooks/useFormSeverity";
import FormSeverityProvider from "@forest/form/providers/FormSeverityProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface RadioForm {
  radioName: string;
  radioChannel: string;
}

function RadioFields() {
  const { control, getValues } = useForm<RadioForm>({
    defaultValues: { radioName: "Radio 1", radioChannel: "13" },
  });
  const { setSeverity, clearSeverity } = useFormSeverity();

  // Stands in for a check on the server, which answers with notes per field.
  const check = () => {
    clearSeverity();
    const { radioName, radioChannel } = getValues();
    if (Number(radioChannel) > 11) {
      setSeverity(
        "radioChannel",
        "warning",
        "Channels above 11 aren't allowed in the US"
      );
    }
    setSeverity(
      "radioName",
      radioName.startsWith("Radio") ? "info" : "success",
      radioName.startsWith("Radio")
        ? "This is the default name"
        : "Name is free"
    );
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormTextField
        control={control}
        helperText="Shown in the device list"
        info="The name other devices see."
        label="Name"
        name="radioName"
        size="small"
      />
      <FormTextField
        control={control}
        helperText="1 to 13"
        info="The channel the radio transmits on."
        label="Channel"
        name="radioChannel"
        size="small"
      />
      <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
        <Button onClick={() => clearSeverity()}>Clear</Button>
        <Button onClick={check} variant="contained">
          Check
        </Button>
      </Stack>
    </Stack>
  );
}

export default function App() {
  return (
    <FormSeverityProvider>
      <RadioFields />
    </FormSeverityProvider>
  );
}
