"use client";
import FormEnumCheckboxGroup from "@forest/form/components/FormEnumCheckboxGroup";
import { isUnspecified } from "@forest/form/utils/options";
import createLabelFactory from "@forest/ui/modules/labels";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

const { getEnumLabel } = createLabelFactory();

// As generated from a protobuf enum.
const Band = {
  BAND_UNSPECIFIED: 0,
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
  bands: Band[];
}

export default function App() {
  const { control } = useForm<RadioForm>({
    defaultValues: { bands: [Band.BAND_5_GHZ] },
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormEnumCheckboxGroup
        control={control}
        filter={(detail) => !isUnspecified(detail)}
        helperText="The access point broadcasts on each band you tick"
        info="Clients pick the fastest band they support."
        label="Bands"
        labels={bandLabels}
        name="bands"
        rules={{
          validate: (bands) => bands.length > 0 || "Tick at least one band",
        }}
      />
    </Stack>
  );
}
