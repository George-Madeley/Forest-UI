"use client";
import FormTextField from "@forest/form/components/FormTextField";
import Stack from "@mui/material/Stack";
import { useForm, useWatch } from "react-hook-form";

interface WifiForm {
  ssid: string;
}

export default function App() {
  const { control } = useForm<WifiForm>({
    defaultValues: { ssid: "forest-office" },
  });
  const ssid = useWatch({ control, name: "ssid" });
  const changed = ssid !== "forest-office";

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormTextField
        control={control}
        helperText={
          changed
            ? "Saving disconnects every client"
            : "The network's name, up to 32 characters"
        }
        info="Clients join the network by this name."
        label="SSID"
        name="ssid"
        rules={{
          required: "Enter the network's name",
          maxLength: { value: 32, message: "Use at most 32 characters" },
        }}
        severity={changed ? "warning" : undefined}
        size="small"
      />
    </Stack>
  );
}
