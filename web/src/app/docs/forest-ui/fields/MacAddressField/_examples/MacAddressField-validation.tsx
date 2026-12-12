"use client";
import { isMacAddress } from "@forest/ui";
import MacAddressField from "@forest/ui/components/MacAddressField";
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
    console.log(`Registering ${data.address}`);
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
          <MacAddressField
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            inputRef={field.ref}
            label="Device MAC address"
            name={field.name}
            onBlur={() => field.onBlur()}
            onChange={(_, value) => field.onChange(value)}
            required
            value={field.value}
          />
        )}
        rules={{
          required: "Enter the device's MAC address",
          validate: (value) =>
            isMacAddress(value) || "Enter a valid MAC address",
        }}
      />
      <Button
        color={formState.isSubmitSuccessful ? "success" : "primary"}
        type="submit"
        variant="outlined"
      >
        {formState.isSubmitSuccessful ? "Registered" : "Register"}
      </Button>
    </Stack>
  );
}
