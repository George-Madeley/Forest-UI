import { Noti } from "@forest/ui/contexts/notiContext";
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
  const [last, setLast] = useState<Noti["key"][]>([]);
  const { addNoti, closeNoti } = useNoti();

  return (
    <Stack spacing={2}>
      <Button
        onClick={() => {
          const key = addNoti(`Noti ${num}`);
          setNum((prev) => prev + 1);
          setLast((prev) => [...prev, key]);
        }}
      >
        Add
      </Button>
      <Button
        onClick={() => {
          if (last.length) {
            closeNoti(last[last.length - 1]);
            setLast((prev) => prev.slice(0, last.length - 1));
          }
        }}
      >
        Close
      </Button>
      <Button onClick={() => closeNoti()}>Close All</Button>
    </Stack>
  );
}
