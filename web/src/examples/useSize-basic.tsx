import useSize from "@forest/ui/hooks/useSize";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useRef } from "react";

import Demo from "./Demo";

export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  const size = useSize(ref);

  return (
    <Demo>
      <Stack
        alignItems="center"
        gap={1}
        justifyContent="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>
          <pre>{JSON.stringify(size, null, 2)}</pre>
        </Typography>
        <TextField
          maxRows={10}
          minRows={3}
          multiline
          ref={ref}
          sx={{
            ["& .MuiInputBase-root textarea"]: {
              resize: "both",
              overflow: "auto",
            },
          }}
        />
      </Stack>
    </Demo>
  );
}
