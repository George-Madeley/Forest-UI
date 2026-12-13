"use client";
import FormSwitch from "@forest/form/components/FormSwitch";
import FormTextField from "@forest/form/components/FormTextField";
import useFormErrorNotifier from "@forest/form/hooks/useFormErrorNotifier";
import useFormSeverity from "@forest/form/hooks/useFormSeverity";
import FormSeverityProvider from "@forest/form/providers/FormSeverityProvider";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface DeviceForm {
  hostname: string;
  ssid: string;
  dhcp: boolean;
  gateway: string;
}

function DeviceFields() {
  const { control, handleSubmit } = useForm<DeviceForm>({
    defaultValues: { hostname: "", ssid: "", dhcp: false, gateway: "" },
  });
  const { setSeverity } = useFormSeverity();
  const notifyErrors = useFormErrorNotifier({ control });

  useEffect(() => {
    setSeverity("dhcp", "warning", "Without DHCP, give each client an address");
  }, [setSeverity]);

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit(() => alert("Saved"), notifyErrors)}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormTextField
        control={control}
        info="The device's name on the network."
        label="Hostname"
        name="hostname"
        rules={{ required: "Enter a hostname" }}
        size="small"
      />
      <FormTextField
        control={control}
        info="The network the device joins."
        label="SSID"
        name="ssid"
        rules={{ required: "Enter the network's name" }}
        size="small"
      />
      <FormSwitch
        control={control}
        info="Hands out addresses to clients."
        label="DHCP"
        name="dhcp"
      />
      <FormTextField
        control={control}
        info="Where traffic leaves the network."
        label="Gateway"
        name="gateway"
        rules={{ required: "Enter the gateway's address" }}
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}

export default function App() {
  return (
    <NotiProvider>
      <FormSeverityProvider>
        <DeviceFields />
      </FormSeverityProvider>
    </NotiProvider>
  );
}
