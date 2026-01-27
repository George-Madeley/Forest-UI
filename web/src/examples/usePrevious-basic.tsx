import usePrevious from "@forest-ui/hooks/usePrevious";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <Demo>
      <Stack
        gap={1}
        justifyContent="center"
        alignItems="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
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
