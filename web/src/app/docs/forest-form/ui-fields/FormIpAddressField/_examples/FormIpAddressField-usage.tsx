"use client";
import FormIpAddressField from "@forest/form/components/FormIpAddressField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface NetworkForm {
  address: string;
  subnet: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<NetworkForm>({
    defaultValues: { address: "", subnet: "192.168.0.0/24" },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => alert(`Saved ${data.address}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormIpAddressField
        control={control}
        helperText="The device's address on the local network"
        info="Find it on the label under the device."
        label="Address"
        name="address"
        rules={{ required: "Enter the device's address" }}
        size="small"
      />
      <FormIpAddressField
        allowCidr
        control={control}
        info="Devices in this block can reach the device."
        label="Subnet"
        name="subnet"
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
