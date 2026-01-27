import useWindowSize from "@forest-ui/hooks/useWindowSize";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const { width, height } = useWindowSize();

  return (
    <Demo>
      <Stack
        gap={1}
        justifyContent="center"
        alignItems="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>
          {width} x {height}
        </Typography>
      </Stack>
    </Demo>
  );
}
