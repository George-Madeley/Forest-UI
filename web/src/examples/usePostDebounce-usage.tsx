import usePostDebounce from "@forest/ui/hooks/usePostDebounce";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [count, setCount] = useState(10);
  const [debounceCount, setDebounceCount] = useState(10);
  usePostDebounce(() => setDebounceCount(count), 1000, [count]);

  return (
    <Demo>
      <Stack
        alignItems="center"
        gap={1}
        justifyContent="center"
        sx={{ width: "100%", height: "100%", maxWidth: "600px" }}
      >
        <Typography>Count: {count}</Typography>
        <Typography>Debounced Count: {debounceCount}</Typography>
        <Button fullWidth onClick={() => setCount((c) => c + 1)}>
          Increment
        </Button>
      </Stack>
    </Demo>
  );
}
