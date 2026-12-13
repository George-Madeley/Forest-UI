"use client";

import PhoneField from "@forest/ui/components/PhoneField";
import Box from "@mui/material/Box";
import { useState } from "react";

export default function App() {
  const [phone, setPhone] = useState<string>("");

  return (
    <Box sx={{ width: "100%", maxWidth: "600px" }}>
      <PhoneField
        fullWidth
        onChange={(_event, value) => setPhone(value)}
        value={phone}
      />
    </Box>
  );
}
