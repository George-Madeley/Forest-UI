import PasswordField from "@forest/ui/components/PasswordField";
import Box from "@mui/material/Box";

import Demo from "./Demo";

export default function App() {
  return (
    <Demo>
      <Box sx={{ width: "100%", maxWidth: "600px" }}>
        <PasswordField fullWidth showStrength />
      </Box>
    </Demo>
  );
}
