import "react-international-phone/style.css";

import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { PhoneNumberUtil } from "google-libphonenumber";

import PhoneField from "@forest-ui/components/PhoneField";

import Demo from "./Demo";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

interface PhoneForm {
  phoneNumber: string;
}

const phoneUtil = PhoneNumberUtil.getInstance();

export default function App() {
  const { control, handleSubmit, formState, reset } = useForm<PhoneForm>({
    defaultValues: {
      password: "",
    },
  });

  const onSubmit: SubmitHandler<PhoneForm> = (data) => {
    console.log(`Validated entered phone number: ${data.phoneNumber}`);
    setTimeout(() => reset(), 2000);
  };

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "400px" }}>
        <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
          <Controller
            control={control}
            name="phoneNumber"
            render={(args) => (
              <PhoneField
                {...args.field}
                error={!!args.fieldState.error}
                fullWidth
                showStrength
                helperText={args.fieldState.error?.message}
                label="Phone Number"
                required
              />
            )}
            rules={{
              validate: (value) => {
                try {
                  return phoneUtil.isValidNumber(
                    phoneUtil.parseAndKeepRawInput(value)
                  );
                } catch {
                  return "Must be a valid phone number";
                }
              },
            }}
          />
          <Button
            variant="outlined"
            fullWidth
            type="submit"
            color={formState.isSubmitSuccessful ? "success" : "primary"}
          >
            {formState.isSubmitSuccessful ? "Submitted" : "Submit"}
          </Button>
        </form>
      </Stack>
    </Demo>
  );
}
