"use client";
import IpAddressField from "@forest/ui/components/IpAddressField";
import { useState } from "react";

export default function App() {
  const [address, setAddress] = useState("192.168.0.1");

  return (
    <IpAddressField
      label="IP address"
      onChange={(_, value) => setAddress(value)}
      value={address}
    />
  );
}
