"use client";
import IpAddressField from "@forest/ui/components/IpAddressField";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack spacing={2} sx={{ width: "100%", maxWidth: "400px" }}>
      <IpAddressField defaultValue="2001:db8::1" ipv6 label="IPv6 address" />
      <IpAddressField
        allowCidr
        defaultValue="2001:db8::/32"
        ipv6
        label="IPv6 prefix"
      />
    </Stack>
  );
}
