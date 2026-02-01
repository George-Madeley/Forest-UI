import InfoLabel from "@forest/ui/components/InfoLabel";
import TextField from "@mui/material/TextField";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <InfoLabel info="This is the info message" label="Name">
        <TextField fullWidth placeholder="placeholder" />
      </InfoLabel>
    </Demo>
  );
}
