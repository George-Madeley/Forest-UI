"use client";
import FormSelect from "@forest/form/components/FormSelect";
import createLabelFactory from "@forest/ui/modules/labels";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

const { getEnumLabel } = createLabelFactory();

const Band = {
  BAND_2_4_GHZ: 1,
  BAND_5_GHZ: 2,
  BAND_6_GHZ: 3,
} as const;

type Band = (typeof Band)[keyof typeof Band];

const bandLabels = getEnumLabel(Band, {
  remove: ["BAND_"],
  overwrites: {
    [Band.BAND_2_4_GHZ]: "2.4 GHz",
    [Band.BAND_5_GHZ]: "5 GHz",
    [Band.BAND_6_GHZ]: "6 GHz",
  },
});

interface RadioForm {
  band: Band | "";
}

export default function App() {
  const { control } = useForm<RadioForm>({ defaultValues: { band: "" } });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormSelect
        control={control}
        helperText="6 GHz needs a Wi-Fi 6E client"
        info="Higher bands are faster but reach less far."
        label="Band"
        name="band"
        options={bandLabels}
        rules={{ required: "Choose a band" }}
        size="small"
      />
    </Stack>
  );
}
