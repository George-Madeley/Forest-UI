import "react-international-phone/style.css";

import PhoneField from "@forest-ui/components/PhoneField";

import Demo from "./Demo";
import Box from "@mui/material/Box";
import { useState } from "react";

export default function App() {
  const [phone, setPhone] = useState<string>("");

  return (
    <Demo>
      <Box sx={{ width: "100%", maxWidth: "400px" }}>
        <PhoneField value={phone} onChange={setPhone} fullWidth />
      </Box>
    </Demo>
  );
}
