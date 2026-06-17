import useToggle from "@forest/ui/hooks/useToggle";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [value, toggleValue] = useToggle(false);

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
        <Typography>{value.toString()}</Typography>
        <Button fullWidth onClick={toggleValue}>
          Toggle
        </Button>
        <Button fullWidth onClick={() => toggleValue(true)}>
          Make True
        </Button>
        <Button fullWidth onClick={() => toggleValue(false)}>
          Make False
        </Button>
      </Stack>
    </Demo>
  );
}
