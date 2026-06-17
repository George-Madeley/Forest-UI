import usePrevious from "@forest/ui/hooks/usePrevious";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <Demo>
      <Stack
        spacing={1}
        sx={{
          width: "100%",
          height: "100%",
          maxWidth: "600px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography>Current: {count}</Typography>
        <Typography>Previous: {previousCount}</Typography>
        <Button fullWidth onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </Button>
      </Stack>
    </Demo>
  );
}
