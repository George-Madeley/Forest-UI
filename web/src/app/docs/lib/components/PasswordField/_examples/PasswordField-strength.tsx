"use client";
import PasswordField from "@forest/ui/components/PasswordField";
import Box from "@mui/material/Box";

export default function App() {
  return (
    <Box sx={{ width: "100%", maxWidth: "600px" }}>
      <PasswordField fullWidth showStrength />
    </Box>
  );
}
