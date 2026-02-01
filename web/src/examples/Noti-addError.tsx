import useNoti from "@forest/ui/hooks/useNoti";
import NotiProvider from "@forest/ui/providers/NotiProvider";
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
  const { addNoti, addErrorNoti } = useNoti();

  const handleClick = () => {
    const num = Math.floor(Math.random() * 100);
    try {
      if (num % 2 === 1) throw new Error("The number is odd!");
    } catch (err) {
      addErrorNoti(err);
      return;
    }
    addNoti("The number is even!", { variant: "success" });
  };

  return <Button onClick={handleClick}>Add</Button>;
}
