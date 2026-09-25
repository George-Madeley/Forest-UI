import InfoLabel from "@forest/ui/components/InfoLabel";
import PasswordField from "@forest/ui/components/PasswordField";
import ToggleForm from "@forest/ui/components/ToggleForm";
import Switch from "@mui/material/Switch";
import TextField from "@mui/material/TextField";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <Demo>
      <ToggleForm
        header={
          <InfoLabel
            info="This will toggle the open and close state of the form"
            label="Enable Auth:"
          >
            <Switch
              checked={open}
              onChange={(_, checked) => setOpen(checked)}
            />
          </InfoLabel>
        }
        open={open}
        variant="outlined"
      >
        <InfoLabel info="Username" label="Username" nested={1}>
          <TextField fullWidth label="Username" />
        </InfoLabel>
        <InfoLabel info="Password" label="Password" nested={1}>
          <PasswordField fullWidth label="Password" />
        </InfoLabel>
      </ToggleForm>
    </Demo>
  );
}
