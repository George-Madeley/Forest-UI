import useNoti from "@forest-ui/hooks/useNoti";
import NotiProvider from "@forest-ui/providers/NotiProvider";
import Button from "@mui/material/Button";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <NotiProvider maxSnack={2}>
        <Child />
      </NotiProvider>
    </Demo>
  );
}

function Child() {
  const { addNoti } = useNoti();

  return <Button onClick={() => addNoti("My Notification")}>Add</Button>;
}
