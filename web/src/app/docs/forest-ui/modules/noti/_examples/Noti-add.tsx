"use client";
import useNoti from "@forest/ui/hooks/useNoti";
import NotiProvider from "@forest/ui/providers/NotiProvider";
import Button from "@mui/material/Button";

export default function App() {
  return (
    <NotiProvider maxSnack={2}>
      <Child />
    </NotiProvider>
  );
}

function Child() {
  const { addNoti } = useNoti();

  return <Button onClick={() => addNoti("My Notification")}>Add</Button>;
}
