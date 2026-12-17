"use client";
import FormSlider from "@forest/form/components/FormSlider";
import FormSwitch from "@forest/form/components/FormSwitch";
import FormTextField from "@forest/form/components/FormTextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { FormProvider, useForm } from "react-hook-form";

interface RadioForm {
  name: string;
  enabled: boolean;
  power: number;
}

export default function App() {
  const methods = useForm<RadioForm>({
    defaultValues: { name: "Radio 1", enabled: true, power: 20 },
  });
  const { control, formState, reset } = methods;

  return (
    // resetField, which the reset buttons use, comes from the FormProvider.
    <FormProvider {...methods}>
      <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
        <FormTextField
          control={control}
          info="Shown in the device list."
          label="Name"
          name="name"
          showDirty
          size="small"
        />
        <FormSwitch
          control={control}
          info="Turns the radio's transmitter on."
          label="Enabled"
          name="enabled"
          showDirty
        />
        <FormSlider
          control={control}
          info="The transmit power, in dBm."
          label="Power"
          max={30}
          min={0}
          name="power"
          showDirty
          valueLabelDisplay="auto"
        />
        <Button
          disabled={!formState.isDirty}
          onClick={() => reset()}
          sx={{ alignSelf: "flex-end" }}
        >
          Reset all
        </Button>
      </Stack>
    </FormProvider>
  );
}
