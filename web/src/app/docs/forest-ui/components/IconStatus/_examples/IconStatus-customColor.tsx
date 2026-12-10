"use client";
import IconStatus from "@forest/ui/components/IconStatus";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import Stack from "@mui/material/Stack";

export default function App() {
  return (
    <Stack
      spacing={1}
      sx={{
        width: "400px",
      }}
    >
      <IconStatus
        caption="Hex"
        color="#7e57c2"
        heading="Heading"
        icon={<SignalCellularAltIcon />}
      />
      <IconStatus
        caption="OKLCH"
        color="oklch(70% 0.15 200)"
        heading="Heading"
        icon={<SignalCellularAltIcon />}
      />
    </Stack>
  );
}
