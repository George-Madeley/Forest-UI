"use client";
import FormMacAddressField from "@forest/form/components/FormMacAddressField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface DeviceForm {
  mac: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<DeviceForm>({
    defaultValues: { mac: "" },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => alert(`Saved ${data.mac}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormMacAddressField
        control={control}
        helperText="On the label under the device"
        info="Only this device may join the network."
        label="MAC address"
        name="mac"
        rules={{ required: "Enter the device's MAC address" }}
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
