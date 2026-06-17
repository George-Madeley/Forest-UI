import PasswordField from "@forest/ui/components/PasswordField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import zxcvbn from "zxcvbn";

import Demo from "./Demo";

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
      <Stack spacing={1} sx={{ width: "100%", maxWidth: "600px" }}>
        <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
          <Controller
            control={control}
            name="password"
            render={(args) => (
              <PasswordField
                {...args.field}
                error={!!args.fieldState.error}
                fullWidth
                helperText={args.fieldState.error?.message}
                label="Password"
                required
                showStrength
              />
            )}
            rules={{
              validate: (value) =>
                zxcvbn(value).score >= 3 || "Password must be stronger",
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
    </Demo>
  );
}
