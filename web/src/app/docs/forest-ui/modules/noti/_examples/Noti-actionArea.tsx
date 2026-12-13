"use client";
import useNoti from "@forest/ui/hooks/useNoti";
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
  const { addNoti, closeNoti } = useNoti();
  const [opened, setOpened] = useState(0);

  const notify = () =>
    addNoti("Firmware 2.4 is ready to install", {
      actionArea: (key) => {
        setOpened((count) => count + 1);
        closeNoti(key);
      },
      action: (
        <Button color="inherit" size="small">
          Later
        </Button>
      ),
    });

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Button onClick={notify}>Add</Button>
      <Typography>Opened {opened} times</Typography>
    </Stack>
  );
}
