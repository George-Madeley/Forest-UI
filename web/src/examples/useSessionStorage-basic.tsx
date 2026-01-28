import useSessionStorage from "@forest-ui/hooks/useSessionStorage";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [original, setOriginal, removeOriginal] = useSessionStorage<string>(
    "example",
    "hello"
  );
  const [copy] = useSessionStorage<string>("example", "hello");

  return (
    <Demo>
      <Stack
        alignItems="center"
        gap={1}
        justifyContent="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>Original: {original}</Typography>
        <Typography>Copy: {copy}</Typography>
        <Button
          fullWidth
          onClick={() =>
            setOriginal((prev) => (prev === "hello" ? "goodbye" : "hello"))
          }
        >
          Toggle Original
        </Button>
        <Button fullWidth onClick={() => removeOriginal()}>
          Remove Original
        </Button>
      </Stack>
    </Demo>
  );
}
