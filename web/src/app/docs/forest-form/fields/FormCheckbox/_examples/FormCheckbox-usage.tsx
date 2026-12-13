"use client";
import FormCheckbox from "@forest/form/components/FormCheckbox";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface ResetForm {
  confirmed: boolean;
}

export default function App() {
  const { control, handleSubmit } = useForm<ResetForm>({
    defaultValues: { confirmed: false },
  });

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit(() => alert("Resetting"))}
      spacing={1}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormCheckbox
        control={control}
        disableLabel
        info={null}
        label="I understand the device loses its settings"
        name="confirmed"
        rules={{ required: "Confirm to reset the device" }}
      />
      <Button color="error" sx={{ alignSelf: "flex-end" }} type="submit">
        Reset
      </Button>
    </Stack>
  );
}
