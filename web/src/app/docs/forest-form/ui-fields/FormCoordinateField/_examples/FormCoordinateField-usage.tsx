"use client";
import FormCoordinateField from "@forest/form/components/FormCoordinateField";
import type { Decimal, Dms } from "@forest/ui/utils/coordinates";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface SiteForm {
  lat: Decimal;
  lng: Dms;
}

export default function App() {
  const { control, handleSubmit } = useForm<SiteForm>({
    defaultValues: {
      lat: { degrees: 50.37, cardinal: "N" },
      lng: { degrees: 4, minutes: 8, seconds: 34, cardinal: "W" },
    },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit(() => alert("Saved"))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormCoordinateField
        control={control}
        direction="lat"
        info="Decimal degrees, north positive."
        label="Latitude"
        name="lat"
        size="small"
      />
      <FormCoordinateField
        control={control}
        direction="lng"
        format="DMS"
        helperText="Degrees, minutes and seconds"
        info="The site's longitude."
        label="Longitude"
        name="lng"
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
