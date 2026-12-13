"use client";
import FormSwitch from "@forest/form/components/FormSwitch";
import Stack from "@mui/material/Stack";
import { useForm, useWatch } from "react-hook-form";

interface RadioForm {
  enabled: boolean;
  guest: boolean;
}

export default function App() {
  const { control } = useForm<RadioForm>({
    defaultValues: { enabled: true, guest: false },
  });
  const enabled = useWatch({ control, name: "enabled" });

  return (
    <Stack spacing={1} sx={{ width: "100%", maxWidth: 560 }}>
      <FormSwitch
        control={control}
        helperText={enabled ? undefined : "Clients can't connect"}
        info="Turns the device's Wi-Fi radio on or off."
        label="Radio"
        name="enabled"
        severity={enabled ? undefined : "warning"}
      />
      <FormSwitch
        control={control}
        disableLabel
        disabled={!enabled}
        helperText="A separate network without access to your devices"
        info={null}
        label="Guest network"
        name="guest"
      />
    </Stack>
  );
}
