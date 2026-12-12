"use client";
import MacAddressField from "@forest/ui/components/MacAddressField";
import { useState } from "react";

export default function App() {
  const [address, setAddress] = useState("00:1A:2B:3C:4D:5E");

  return (
    <MacAddressField
      label="MAC address"
      onChange={(_, value) => setAddress(value)}
      value={address}
    />
  );
}
