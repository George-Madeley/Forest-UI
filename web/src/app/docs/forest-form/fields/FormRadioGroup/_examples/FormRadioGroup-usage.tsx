"use client";
import FormRadioGroup from "@forest/form/components/FormRadioGroup";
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
  band: Band | null;
}

export default function App() {
  const { control } = useForm<RadioForm>({ defaultValues: { band: null } });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormRadioGroup
        control={control}
        helperText="6 GHz needs a Wi-Fi 6E client"
        info="Higher bands are faster but reach less far."
        label="Band"
        name="band"
        options={bandOptions}
        row
        rules={{ required: "Choose a band" }}
      />
    </Stack>
  );
}
