import InfoButton from "@forest/ui/components/InfoButton";
import NotiProvider from "@forest/ui/providers/NotiProvider";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <NotiProvider>
        <InfoButton info="This is the info message" />
      </NotiProvider>
    </Demo>
  );
}
