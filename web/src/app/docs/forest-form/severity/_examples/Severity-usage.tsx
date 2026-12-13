"use client";
import FormTextField from "@forest/form/components/FormTextField";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 560 }}>
      <FormTextField
        disableController
        helperText="Enter a hostname"
        info="The device's name on the network."
        label="Hostname"
        name="hostname"
        severity="error"
        size="small"
        value=""
      />
      <FormTextField
        disableController
        helperText="Changing the SSID disconnects every client"
        info="Clients must join the new network."
        label="SSID"
        name="ssid"
        severity="warning"
        size="small"
        value="forest-office"
      />
      <FormTextField
        disableController
        helperText="Shared with the guest network"
        info="The Wi-Fi channel the radio uses."
        label="Channel"
        name="channel"
        severity="info"
        size="small"
        value="36"
      />
      <FormTextField
        disableController
        helperText="The server answered"
        info="Where the device sets its clock from."
        label="NTP server"
        name="ntp"
        severity="success"
        size="small"
        value="pool.ntp.org"
      />
    </Stack>
  );
}
