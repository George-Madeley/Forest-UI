import { useState } from "react";

import InfoLabel from "@forest-ui/components/InfoLabel";
import ToggleForm from "@forest-ui/components/ToggleForm";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [name, setName] = useState("");

  return (
    <Demo>
      <ToggleForm
        header={
          <InfoLabel
            info="Typing in the name 'Fred' will open the form"
            label="Name:"
          >
            <TextField
              fullWidth
              onChange={(event) => setName(event.target.value)}
              value={name}
            />
          </InfoLabel>
        }
        open={name.toLocaleLowerCase() === "fred"}
      >
        <Typography>You entered the name &quot;Fred&quot;</Typography>
      </ToggleForm>
    </Demo>
  );
}
