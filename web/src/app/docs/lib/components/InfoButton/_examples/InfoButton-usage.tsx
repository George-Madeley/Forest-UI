"use client";
import InfoButton from "@forest/ui/components/InfoButton";
import NotiProvider from "@forest/ui/providers/NotiProvider";

export default function App() {
  return (
    <NotiProvider>
      <InfoButton info="This is the info message" />
    </NotiProvider>
  );
}
