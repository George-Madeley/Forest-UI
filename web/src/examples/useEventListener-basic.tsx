import useEventListener from "@forest-ui/hooks/useEventListener";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [key, setKey] = useState("");
  useEventListener("keydown", (e) => {
    setKey(e.key);
  });

  return (
    <Demo>
      <Typography>Last key: {key}</Typography>
    </Demo>
  );
}
