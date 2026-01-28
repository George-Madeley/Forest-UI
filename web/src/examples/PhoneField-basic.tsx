import "react-international-phone/style.css";

import PhoneField from "@forest-ui/components/PhoneField";
import Box from "@mui/material/Box";
import { useState } from "react";

import Demo from "./Demo";

export default function App() {
  const [phone, setPhone] = useState<string>("");

  return (
    <Demo>
      <Box sx={{ width: "100%", maxWidth: "400px" }}>
        <PhoneField fullWidth onChange={setPhone} value={phone} />
      </Box>
    </Demo>
  );
}
