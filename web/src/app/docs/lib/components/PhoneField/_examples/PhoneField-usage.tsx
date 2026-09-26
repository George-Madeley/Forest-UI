"use client";

import "react-international-phone/style.css";

import PhoneField from "@forest/ui/components/PhoneField";
import Box from "@mui/material/Box";
import { useState } from "react";

export default function App() {
  const [phone, setPhone] = useState<string>("");

  return (
    <Box sx={{ width: "100%", maxWidth: "600px" }}>
      <PhoneField fullWidth onChange={setPhone} value={phone} />
    </Box>
  );
}
