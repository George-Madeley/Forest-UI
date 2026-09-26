"use client";
import useNoti from "@forest/ui/hooks/useNoti";
import useOnMount from "@forest/ui/hooks/useOnMount";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export default function App() {
  return (
    <NotiProvider>
      <Child />
    </NotiProvider>
  );
}

function Child() {
  const { addNoti } = useNoti();
  const [count, setCount] = useState(10);
  const reset = useOnMount(() => {
    addNoti(count);
  }, [count]);

  return (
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
      <Typography>Count: {count}</Typography>
      <Button
        fullWidth
        onClick={() => setCount((prev) => prev + 1)}
        variant="outlined"
      >
        Increment
      </Button>
      <Button fullWidth onClick={reset} variant="outlined">
        Reset
      </Button>
    </Stack>
  );
}
