import getMesh from "@forest-ui/styles/getMesh";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          width: "50%",
          height: "50%",
          ...getMesh(
            (theme) => theme.palette.primary.main,
            [
              (theme) => theme.palette.primary.light,
              (theme) => theme.palette.primary.main,
              (theme) => theme.palette.primary.dark,
            ],
            0.35
          ),
        }}
      >
        <Typography fontWeight={700} variant="h3">
          MESH
        </Typography>
      </Stack>
    </Demo>
  );
}
