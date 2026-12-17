"use client";
import { revealField } from "@forest/form/components/FormField";
import FormSwitch from "@forest/form/components/FormSwitch";
import FormTextField from "@forest/form/components/FormTextField";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface WifiForm {
  wifi: { ssid: string; hidden: boolean };
}

export default function App() {
  const { control } = useForm<WifiForm>({
    defaultValues: { wifi: { ssid: "home", hidden: false } },
  });

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Link href="#wifi_ssid">Go to the SSID</Link>
        <Button onClick={() => revealField("wifi_hidden")} size="small">
          Reveal &quot;Hidden network&quot;
        </Button>
      </Stack>
      <FormTextField
        control={control}
        info="The name devices see when they look for networks."
        label="SSID"
        name="wifi.ssid"
        size="small"
      />
      <FormSwitch
        control={control}
        info="Devices must be given the SSID to join."
        label="Hidden network"
        name="wifi.hidden"
      />
    </Stack>
  );
}
