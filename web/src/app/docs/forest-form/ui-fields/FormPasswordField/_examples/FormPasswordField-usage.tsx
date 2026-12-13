"use client";
import FormPasswordField from "@forest/form/components/FormPasswordField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface AccountForm {
  password: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<AccountForm>({
    defaultValues: { password: "" },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit(() => alert("Saved"))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormPasswordField
        control={control}
        helperText="At least 12 characters"
        info="Used to sign in to the device."
        label="Password"
        name="password"
        rules={{
          required: "Enter a password",
          minLength: { value: 12, message: "Use at least 12 characters" },
        }}
        showStrength
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
