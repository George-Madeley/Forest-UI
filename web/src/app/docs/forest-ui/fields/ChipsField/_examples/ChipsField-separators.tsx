"use client";
import ChipsField from "@forest/ui/components/ChipsField";
import Box from "@mui/material/Box";

/**
 * Upper-cases a number plate and removes its spaces.
 *
 * @param entry - The plate as typed.
 * @returns The normalized plate.
 */
const normalizePlate = (entry: string) =>
  entry.replace(/\s/g, "").toUpperCase();

export default function App() {
  return (
    <Box sx={{ width: "100%", maxWidth: "600px" }}>
      <ChipsField
        fullWidth
        helperText="Separate plates with a comma, a semicolon or a new line"
        label="Number plates"
        normalize={normalizePlate}
        placeholder="Type or paste number plates"
        separators={[",", ";", "\n"]}
      />
    </Box>
  );
}
