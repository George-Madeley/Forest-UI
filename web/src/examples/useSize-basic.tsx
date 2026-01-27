import { useRef } from "react";

import useSize from "@forest-ui/hooks/useSize";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  const size = useSize(ref);

  return (
    <Demo>
      <Stack
        gap={1}
        justifyContent="center"
        alignItems="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>
          <pre>{JSON.stringify(size, null, 2)}</pre>
        </Typography>
        <TextField
          ref={ref}
          multiline
          minRows={3}
          maxRows={10}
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
