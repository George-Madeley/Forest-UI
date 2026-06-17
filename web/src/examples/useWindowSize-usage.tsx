import useWindowSize from "@forest/ui/hooks/useWindowSize";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const { width, height } = useWindowSize();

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
        <Typography>
          {width} x {height}
        </Typography>
      </Stack>
    </Demo>
  );
}
