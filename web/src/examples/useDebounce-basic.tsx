import { useState } from "react";

import useDebounce from "@forest-ui/hooks/useDebounce";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [count, setCount] = useState(10);
  const [debouncedCount, setDebounceCount] = useState(10);
  useDebounce(() => setDebounceCount(count), 1000, [count]);

  return (
    <Demo>
      <Stack
        gap={1}
        justifyContent="center"
        alignItems="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>Count: {count}</Typography>
        <Typography>Debounced Count: {debouncedCount}</Typography>
        <Button fullWidth onClick={() => setCount((c) => c + 1)}>
          Increment
        </Button>
      </Stack>
    </Demo>
  );
}
