import useUpdateEffect from "@forest-ui/hooks/useUpdateEffect";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";
import { useState } from "react";
import useNoti from "@forest-ui/hooks/useNoti";
import NotiProvider from "@forest-ui/providers/NotiProvider";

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
  useUpdateEffect(() => addNoti(count), [count]);

  return (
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
    </Stack>
  );
}
