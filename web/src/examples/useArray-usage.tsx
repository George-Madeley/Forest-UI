import useArray from "@forest/ui/hooks/useArray";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const { array, set, push, remove, filter, update, clear } = useArray([
    1, 2, 3, 4, 5, 6,
  ]);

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
        <Typography>{array.join(", ")}</Typography>
        <Button fullWidth onClick={() => push(7)}>
          Add 7
        </Button>
        <Button fullWidth onClick={() => update(1, 9)}>
          Change Second Element To 9
        </Button>
        <Button fullWidth onClick={() => remove(1)}>
          Remove Second Element
        </Button>
        <Button fullWidth onClick={() => filter((n) => n < 3)}>
          Keep Numbers Less Than 4
        </Button>
        <Button fullWidth onClick={() => set([1, 2])}>
          Set To 1, 2
        </Button>
        <Button fullWidth onClick={clear}>
          Clear
        </Button>
      </Stack>
    </Demo>
  );
}
