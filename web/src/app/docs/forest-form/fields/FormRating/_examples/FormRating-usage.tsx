"use client";
import FormRating from "@forest/form/components/FormRating";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface RadioForm {
  quality: number | null;
}

export default function App() {
  const { control } = useForm<RadioForm>({ defaultValues: { quality: null } });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormRating
        control={control}
        helperText="How clear the call was"
        info="Ratings help us find faulty links."
        label="Call quality"
        name="quality"
        rules={{ required: "Rate the call" }}
      />
    </Stack>
  );
}
