"use client";
import MacAddressField from "@forest/ui/components/MacAddressField";

export default function App() {
  return (
    <MacAddressField
      defaultValue="00-1A-2B-3C-4D-5E"
      label="MAC address"
      separator="-"
    />
  );
}
