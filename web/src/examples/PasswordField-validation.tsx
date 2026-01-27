import { Controller, SubmitHandler, useForm } from "react-hook-form";
import zxcvbn from "zxcvbn";

import PasswordField from "@forest-ui/components/PasswordField";

import Demo from "./Demo";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

interface PasswordForm {
  password: string;
}

export default function App() {
  const { control, handleSubmit, formState, reset } = useForm<PasswordForm>({
    defaultValues: {
      password: "",
    },
  });

  const onSubmit: SubmitHandler<PasswordForm> = (data) => {
    console.log(`Validated entered password: ${data.password}`);
    setTimeout(() => reset(), 2000);
  };

  return (
    <Demo>
      <Stack gap={1} sx={{ width: "100%", maxWidth: "400px" }}>
        <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
          <Controller
            control={control}
            name="password"
            render={(args) => (
              <PasswordField
                {...args.field}
                error={!!args.fieldState.error}
                fullWidth
                showStrength
                helperText={args.fieldState.error?.message}
                label="Password"
                required
              />
            )}
            rules={{
              validate: (value) =>
                zxcvbn(value).score >= 3 || "Password must be stronger",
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
