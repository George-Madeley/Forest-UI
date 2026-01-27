import { useState } from "react";

import useTimeout from "@forest-ui/hooks/useTimeout";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [count, setCount] = useState(10);
  const { clear, reset } = useTimeout(() => setCount(0), 1000);

  return (
    <Demo>
      <Stack
        gap={1}
        justifyContent="center"
        alignItems="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>Count: {count}</Typography>
        <Button fullWidth onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </Button>
        <Button fullWidth onClick={clear}>
          Clear Timeout
        </Button>
        <Button fullWidth onClick={reset}>
          Reset Timeout
        </Button>
      </Stack>
    </Demo>
  );
}
