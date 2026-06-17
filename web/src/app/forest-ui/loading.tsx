import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";

export default function Loading() {
  return (
    <Stack
      sx={{
        alignItems: "center",
        justifyContent: "start",
        width: "100%",
        height: "65vh",
      }}
    >
      <LinearProgress sx={{ width: "100%" }} />
    </Stack>
  );
}
