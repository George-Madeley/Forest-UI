"use client";
import FormCheckboxGroup from "@forest/form/components/FormCheckboxGroup";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

const Band = {
  BAND_2_4_GHZ: 1,
  BAND_5_GHZ: 2,
  BAND_6_GHZ: 3,
} as const;

type Band = (typeof Band)[keyof typeof Band];

const bandOptions = [
  { value: Band.BAND_2_4_GHZ, label: "2.4 GHz" },
  { value: Band.BAND_5_GHZ, label: "5 GHz" },
  { value: Band.BAND_6_GHZ, label: "6 GHz", disabled: true },
];

interface RadioForm {
  bands: Band[];
}

export default function App() {
  const { control } = useForm<RadioForm>({
    defaultValues: { bands: [Band.BAND_5_GHZ] },
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormCheckboxGroup
        control={control}
        helperText="The access point broadcasts on each band you tick"
        info="Clients pick the fastest band they support."
        label="Bands"
        name="bands"
        options={bandOptions}
        rules={{
          validate: (bands) => bands.length > 0 || "Tick at least one band",
        }}
      />
    </Stack>
  );
}
