import useNoti from "@forest/ui/hooks/useNoti";
import useOnMount from "@forest/ui/hooks/useOnMount";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <NotiProvider>
        <Child />
      </NotiProvider>
    </Demo>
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
      alignItems="center"
      gap={1}
      justifyContent="center"
      sx={{ width: "100%", height: "100%", maxWidth: "600px" }}
    >
      <Typography>Count: {count}</Typography>
      <Button fullWidth onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </Button>
      <Button fullWidth onClick={reset}>
        Reset
      </Button>
    </Stack>
  );
}
