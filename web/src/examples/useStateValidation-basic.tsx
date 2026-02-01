import useStateValidation from "@forest/ui/hooks/useStateValidation";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import Demo from "./Demo";

export default function App() {
  const [username, setUsername, isValid] = useStateValidation<string>(
    "",
    (name) => name.length > 5
  );

  return (
    <Demo>
      <Stack
        alignItems="center"
        gap={1}
        justifyContent="center"
        sx={{ width: "100%", height: "100%", maxWidth: "400px" }}
      >
        <Typography>Valid: {isValid.toString()}</Typography>
        <TextField
          label="Username"
          onChange={(event) => setUsername(event.target.value)}
          value={username}
        />
      </Stack>
    </Demo>
  );
}
