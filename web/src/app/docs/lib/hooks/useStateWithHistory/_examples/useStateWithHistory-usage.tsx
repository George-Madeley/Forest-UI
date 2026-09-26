"use client";
import useStateWithHistory from "@forest/ui/hooks/useStateWithHistory";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function App() {
  const [count, setCount, { history, pointer, back, forward, go }] =
    useStateWithHistory<number>(1);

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
      <Typography>History: {history.join(", ")}</Typography>
      <Typography>Pointer: {pointer}</Typography>
      <Button
        fullWidth
        onClick={() => setCount((prev) => prev * 2)}
        variant="outlined"
      >
        Double
      </Button>
      <Button
        fullWidth
        onClick={() => setCount((prev) => prev + 1)}
        variant="outlined"
      >
        Increment
      </Button>
      <Button fullWidth onClick={back} variant="outlined">
        Back
      </Button>
      <Button fullWidth onClick={forward} variant="outlined">
        Forward
      </Button>
      <Button fullWidth onClick={() => go(2)} variant="outlined">
        Go To Index 2
      </Button>
    </Stack>
  );
}
