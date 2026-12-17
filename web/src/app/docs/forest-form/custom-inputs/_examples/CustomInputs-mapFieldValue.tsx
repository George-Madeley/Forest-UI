"use client";
import {
  FormFieldController,
  mapFieldValue,
} from "@forest/form/components/FormController";
import { renderSlider } from "@forest/form/components/FormSlider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useForm, useWatch } from "react-hook-form";

interface DisplayForm {
  // The device takes a fraction, from 0 to 1.
  brightness: number;
}

export default function App() {
  const { control } = useForm<DisplayForm>({
    defaultValues: { brightness: 0.75 },
  });
  const brightness = useWatch({ control, name: "brightness" });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormFieldController
        control={control}
        group
        helperText={`The form holds ${brightness}`}
        info={null}
        label="Brightness"
        name="brightness"
        render={(args) =>
          renderSlider(
            mapFieldValue(
              args,
              (fraction: number) => Math.round(fraction * 100),
              (percent: number) => percent / 100
            ),
            { valueLabelDisplay: "auto", valueLabelFormat: (p) => `${p}%` }
          )
        }
      />
      <Typography variant="body2">
        The slider shows a percentage; the form keeps the fraction.
      </Typography>
    </Stack>
  );
}
