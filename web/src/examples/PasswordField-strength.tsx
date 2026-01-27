import PasswordField from "@forest-ui/components/PasswordField";

import Demo from "./Demo";
import Box from "@mui/material/Box";

export default function App() {
  return (
    <Demo>
      <Box sx={{ width: "100%", maxWidth: "400px" }}>
        <PasswordField fullWidth showStrength />
      </Box>
    </Demo>
  );
}
