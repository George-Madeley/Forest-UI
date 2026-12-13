"use client";
import FormTextField from "@forest/form/components/FormTextField";
import Stack from "@mui/material/Stack";
import { useForm, useWatch } from "react-hook-form";

interface WifiForm {
  networkName: string;
}

export default function App() {
  const { control } = useForm<WifiForm>({
    defaultValues: { networkName: "forest-office" },
  });
  const networkName = useWatch({ control, name: "networkName" });
  const changed = networkName !== "forest-office";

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
        name="networkName"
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
