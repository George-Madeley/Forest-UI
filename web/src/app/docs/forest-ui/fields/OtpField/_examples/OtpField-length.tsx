"use client";
import OtpField from "@forest/ui/components/OtpField";
import Box from "@mui/material/Box";

export default function App() {
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 3, maxWidth: 400 }}
    >
      <OtpField fullWidth label="PIN" length={4} type="password" />
      <OtpField
        label="Recovery code"
        length={5}
        slotProps={{ input: { size: "small" } }}
        validateChar={(char) => /^[A-Za-z0-9]$/.test(char)}
      />
    </Box>
  );
}
