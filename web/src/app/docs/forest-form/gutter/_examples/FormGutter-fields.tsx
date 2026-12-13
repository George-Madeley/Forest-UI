"use client";
import FormSwitch from "@forest/form/components/FormSwitch";
import FormTextField from "@forest/form/components/FormTextField";
import Stack from "@mui/material/Stack";
import { FormProvider, useForm } from "react-hook-form";

interface RadioForm {
  name: string;
  channel: string;
  enabled: boolean;
}

export default function App() {
  const methods = useForm<RadioForm>({
    defaultValues: { name: "Radio 1", channel: "36", enabled: true },
    mode: "onChange",
  });
  const { control } = methods;

  return (
    <FormProvider {...methods}>
      <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
        <FormTextField
          control={control}
          info="Shown in the device list."
          label="Name"
          name="name"
          rules={{ required: "Enter a name" }}
          showDirty
          size="small"
        />
        <FormTextField
          control={control}
          gutterPosition="right"
          helperText="A number from 1 to 165"
          info="The channel the radio transmits on."
          label="Channel"
          name="channel"
          rules={{
            validate: (value) =>
              (Number(value) >= 1 && Number(value) <= 165) ||
              "Enter a channel from 1 to 165",
          }}
          showDirty
          size="small"
          slotProps={{ infoLabel: { size: "small" } }}
        />
        <FormSwitch
          control={control}
          hideReset
          info="Turns the radio's transmitter on."
          label="Enabled"
          name="enabled"
          showDirty
        />
      </Stack>
    </FormProvider>
  );
}
