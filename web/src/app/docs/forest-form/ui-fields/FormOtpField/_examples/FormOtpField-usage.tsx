"use client";
import FormOtpField from "@forest/form/components/FormOtpField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface VerifyForm {
  code: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<VerifyForm>({
    defaultValues: { code: "" },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => alert(`Verified ${data.code}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormOtpField
        control={control}
        helperText="Sent to your phone"
        info="The code is valid for five minutes."
        label="Code"
        name="code"
        rules={{
          required: "Enter the code",
          minLength: { value: 6, message: "Enter all 6 digits" },
        }}
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Verify
      </Button>
    </Stack>
  );
}
