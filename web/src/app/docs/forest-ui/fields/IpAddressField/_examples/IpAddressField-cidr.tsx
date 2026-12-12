"use client";
import IpAddressField from "@forest/ui/components/IpAddressField";

export default function App() {
  return <IpAddressField allowCidr defaultValue="10.0.0.0/8" label="Subnet" />;
}
