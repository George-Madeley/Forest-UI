"use client";
import FormController from "@forest/form/components/FormController";
import { isIpv4 } from "@forest/ui";
import IpAddressField from "@forest/ui/components/IpAddressField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface DeviceForm {
  address: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<DeviceForm>({
    defaultValues: { address: "" },
  });

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit((data) => alert(`Saved ${data.address}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormController
        control={control}
        helperText="The device's address on the local network"
        info="Find it on the label under the device."
        label="IP address"
        name="address"
        render={({ field, ids, describedBy, error, disabled }) => (
          <IpAddressField
            disabled={disabled}
            error={error}
            // The FormController shows the message; the field mustn't add its own.
            helperText={false}
            id={ids.inputId}
            inputRef={field.ref}
            name={field.name}
            onBlur={() => field.onBlur()}
            onChange={(_, value) => field.onChange(value)}
            size="small"
            slotProps={{ htmlInput: { "aria-describedby": describedBy } }}
            value={field.value}
          />
        )}
        rules={{
          required: "Enter the device's address",
          validate: (value) => isIpv4(value) || "Enter a valid IPv4 address",
        }}
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
