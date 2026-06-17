import useNoti from "@forest/ui/hooks/useNoti";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <NotiProvider maxSnack={4}>
        <Child />
      </NotiProvider>
    </Demo>
  );
}

function Child() {
  const [num, setNum] = useState<number>(1);
  const { addNoti, toggleDrawerOpen } = useNoti();

  return (
    <Stack spacing={2}>
      <Button
        onClick={() => {
          addNoti(`Noti ${num}`, { commit: true });
          setNum((prev) => prev + 1);
        }}
      >
        Add
      </Button>
      <Button onClick={toggleDrawerOpen}>Open</Button>
    </Stack>
  );
}
