"use client";
import FormSlider from "@forest/form/components/FormSlider";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface RadioForm {
  power: number;
  channels: number[];
}

export default function App() {
  const { control } = useForm<RadioForm>({
    defaultValues: { power: 17, channels: [1, 11] },
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormSlider
        control={control}
        helperText="dBm; lower it to keep the network indoors"
        info="Regulations cap the power per band."
        label="Transmit power"
        marks
        max={20}
        min={5}
        name="power"
        valueLabelDisplay="auto"
      />
      <FormSlider
        control={control}
        helperText="The channels the access point may pick"
        info={null}
        label="Channels"
        max={13}
        min={1}
        name="channels"
        valueLabelDisplay="auto"
      />
    </Stack>
  );
}
