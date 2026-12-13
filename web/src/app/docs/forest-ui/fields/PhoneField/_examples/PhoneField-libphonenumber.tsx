"use client";
import PhoneField, { isValidPhone } from "@forest/ui/components/PhoneField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { PhoneNumberUtil } from "google-libphonenumber";
import { Controller, SubmitHandler, useForm } from "react-hook-form";

interface PhoneForm {
  phoneNumber: string;
}

const phoneUtil = PhoneNumberUtil.getInstance();

export default function App() {
  const { control, handleSubmit, formState, reset } = useForm<PhoneForm>({
    defaultValues: {
      phoneNumber: "",
    },
  });

  const onSubmit: SubmitHandler<PhoneForm> = (data) => {
    console.log(`Validated entered phone number: ${data.phoneNumber}`);
    setTimeout(() => reset(), 2000);
  };

  return (
    <Stack spacing={1} sx={{ width: "100%", maxWidth: "600px" }}>
      <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
        <Controller
          control={control}
          name="phoneNumber"
          render={(args) => (
            <PhoneField
              {...args.field}
              error={!!args.fieldState.error}
              fullWidth
              helperText={args.fieldState.error?.message}
              label="Phone Number"
              // The field passes the E.164 number second; react-hook-form
              // would read the input's formatted text from the event.
              onChange={(_event, value) => args.field.onChange(value)}
              required
            />
          )}
          rules={{
            validate: (value) =>
              isValidPhone(value, {
                validate: (phone) =>
                  phoneUtil.isValidNumber(phoneUtil.parse(phone)),
              }) || "Must be a valid phone number",
          }}
        />
        <Button
          color={formState.isSubmitSuccessful ? "success" : "primary"}
          fullWidth
          type="submit"
          variant="outlined"
        >
          {formState.isSubmitSuccessful ? "Submitted" : "Submit"}
        </Button>
      </form>
    </Stack>
  );
}
