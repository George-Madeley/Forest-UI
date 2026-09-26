"use client";
import useToggle from "@forest/ui/hooks/useToggle";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function App() {
  const [value, toggleValue] = useToggle(false);

  return (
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
      <Button fullWidth onClick={toggleValue} variant="outlined">
        Toggle
      </Button>
      <Button fullWidth onClick={() => toggleValue(true)} variant="outlined">
        Make True
      </Button>
      <Button fullWidth onClick={() => toggleValue(false)} variant="outlined">
        Make False
      </Button>
    </Stack>
  );
}
