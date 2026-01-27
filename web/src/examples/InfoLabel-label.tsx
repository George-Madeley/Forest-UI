import InfoLabel from "@forest-ui/components/InfoLabel";
import TextField from "@mui/material/TextField";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <InfoLabel label="Name" info="This is the info message">
        <TextField placeholder="placeholder" fullWidth />
      </InfoLabel>
    </Demo>
  );
}
