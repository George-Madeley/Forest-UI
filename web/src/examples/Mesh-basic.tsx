import getMesh from "@forest-ui/styles/getMesh";

import Demo from "./Demo";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function App() {
  return (
    <Demo>
      <Stack
        justifyContent="center"
        alignItems="center"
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
        <Typography variant="h3" fontWeight={700}>
          MESH
        </Typography>
      </Stack>
    </Demo>
  );
}
