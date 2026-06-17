import useStateWithHistory from "@forest/ui/hooks/useStateWithHistory";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [count, setCount, { history, pointer, back, forward, go }] =
    useStateWithHistory<number>(1);

  return (
    <Demo>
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
        <Typography>History: {history.join(", ")}</Typography>
        <Typography>Pointer: {pointer}</Typography>
        <Button fullWidth onClick={() => setCount((prev) => prev * 2)}>
          Double
        </Button>
        <Button fullWidth onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </Button>
        <Button fullWidth onClick={back}>
          Back
        </Button>
        <Button fullWidth onClick={forward}>
          Forward
        </Button>
        <Button fullWidth onClick={() => go(2)}>
          Go To Index 2
        </Button>
      </Stack>
    </Demo>
  );
}
