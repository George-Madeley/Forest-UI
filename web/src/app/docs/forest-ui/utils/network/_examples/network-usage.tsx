"use client";
import {
  isCidr,
  isIpv4,
  isIpv6,
  isLocalhost,
  isMacAddress,
  isPrivateNetwork,
} from "@forest/ui/utils/network";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  const [value, setValue] = useState("192.168.0.1");
  const checks = {
    isLocalhost: isLocalhost(value),
    isPrivateNetwork: isPrivateNetwork(value),
    isIpv4: isIpv4(value),
    isIpv6: isIpv6(value),
    isCidr: isCidr(value) || isCidr(value, 6),
    isMacAddress: isMacAddress(value),
  };

  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: 400 }}>
      <TextField
        helperText="Try localhost, fe80::1, 10.0.0.0/8 or 00:1A:2B:3C:4D:5E"
        label="Host or address"
        onChange={(event) => setValue(event.target.value)}
        value={value}
      />
      {Object.entries(checks).map(([name, result]) => (
        <Typography key={name} sx={{ fontFamily: "monospace" }}>
          {name}: {String(result)}
        </Typography>
      ))}
    </Stack>
  );
}
