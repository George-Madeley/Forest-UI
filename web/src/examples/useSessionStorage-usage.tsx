import useSessionStorage from "@forest/ui/hooks/useSessionStorage";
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
        spacing={1}
        sx={{
          width: "100%",
          height: "100%",
          maxWidth: "600px",
          justifyContent: "center",
          alignItems: "center",
        }}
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
