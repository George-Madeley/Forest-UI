"use client";
import FormTextField from "@forest/form/components/FormTextField";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface SearchForm {
  query: string;
}

export default function App() {
  const { control } = useForm<SearchForm>({ defaultValues: { query: "" } });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <FormTextField
        control={control}
        disableLabel
        helperText="Name, serial number or IP address"
        info={null}
        label="Search devices"
        name="query"
      />
    </Stack>
  );
}
