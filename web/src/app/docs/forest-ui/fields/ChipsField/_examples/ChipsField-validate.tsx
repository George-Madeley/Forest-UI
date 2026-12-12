"use client";
import ChipsField from "@forest/ui/components/ChipsField";
import Box from "@mui/material/Box";

/**
 * Accepts a valid email address.
 *
 * @param entry - The normalized entry.
 * @returns `true`, or the error message.
 */
const validateEmail = (entry: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry) ||
  `"${entry}" is not an email address`;

export default function App() {
  return (
    <Box sx={{ width: "100%", maxWidth: "600px" }}>
      <ChipsField
        fullWidth
        helperText="Up to five recipients"
        label="Recipients"
        maxChips={5}
        normalize={(entry) => entry.trim().toLowerCase()}
        validate={validateEmail}
      />
    </Box>
  );
}
