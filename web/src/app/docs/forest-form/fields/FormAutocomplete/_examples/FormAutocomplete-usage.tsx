"use client";
import FormAutocomplete from "@forest/form/components/FormAutocomplete";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

const sites = ["Leeds", "York", "Hull", "Sheffield", "Bradford"];

interface RadioForm {
  site: string | null;
  backups: string[];
}

export default function App() {
  const { control } = useForm<RadioForm>({
    defaultValues: { site: null, backups: [] },
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormAutocomplete
        control={control}
        helperText="The site the access point is installed at"
        info="Sites are set up by an administrator."
        label="Site"
        name="site"
        options={sites}
        rules={{ required: "Choose a site" }}
      />
      <FormAutocomplete
        control={control}
        filterSelectedOptions
        info={null}
        label="Backup sites"
        multiple
        name="backups"
        options={sites}
      />
    </Stack>
  );
}
