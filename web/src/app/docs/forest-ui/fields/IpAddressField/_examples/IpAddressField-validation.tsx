"use client";
import { isIpv4 } from "@forest/ui";
import IpAddressField from "@forest/ui/components/IpAddressField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Controller, SubmitHandler, useForm } from "react-hook-form";

interface DeviceForm {
  address: string;
}

export default function App() {
  const { control, handleSubmit, formState, reset } = useForm<DeviceForm>({
    defaultValues: { address: "" },
  });

  const onSubmit: SubmitHandler<DeviceForm> = (data) => {
    console.log(`Connecting to ${data.address}`);
    setTimeout(() => reset(), 2000);
  };

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      spacing={1}
      sx={{ width: "100%", maxWidth: "400px" }}
    >
      <Controller
        control={control}
        name="address"
        render={({ field, fieldState }) => (
          <IpAddressField
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            inputRef={field.ref}
            label="Device address"
            name={field.name}
            onBlur={() => field.onBlur()}
            onChange={(_, value) => field.onChange(value)}
            required
            value={field.value}
          />
        )}
        rules={{
          required: "Enter the device's address",
          validate: (value) => isIpv4(value) || "Enter a valid IPv4 address",
        }}
      />
      <Button
        color={formState.isSubmitSuccessful ? "success" : "primary"}
        type="submit"
        variant="outlined"
      >
        {formState.isSubmitSuccessful ? "Connected" : "Connect"}
      </Button>
    </Stack>
  );
}
