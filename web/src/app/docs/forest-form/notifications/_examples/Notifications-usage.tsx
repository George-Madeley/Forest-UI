"use client";
import FormSwitch from "@forest/form/components/FormSwitch";
import FormTextField from "@forest/form/components/FormTextField";
import useFormErrorNotifier from "@forest/form/hooks/useFormErrorNotifier";
import { defineFormFields } from "@forest/form/utils/formFields";
import useFormSeverity from "@forest/form/hooks/useFormSeverity";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface DeviceSettings {
  hostname: string;
  ssid: string;
  dhcp: boolean;
  gateway: string;
}

const deviceFields = defineFormFields<DeviceSettings>()({
  hostname: { label: "Device name" },
  ssid: { label: "SSID" },
  dhcp: { label: "DHCP" },
  gateway: { label: "Gateway" },
});

function DeviceFields() {
  const { control, handleSubmit } = useForm<DeviceSettings>({
    defaultValues: { hostname: "", ssid: "", dhcp: false, gateway: "" },
  });
  const { setSeverity } = useFormSeverity({ control });
  const notifyErrors = useFormErrorNotifier({
    control,
    fields: deviceFields,
    notiOptions: (severity) =>
      severity === "error" ? { autoHideDuration: null } : {},
  });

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
        label="Device name"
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
    <NotiProvider maxSnack={4}>
      <DeviceFields />
    </NotiProvider>
  );
}
