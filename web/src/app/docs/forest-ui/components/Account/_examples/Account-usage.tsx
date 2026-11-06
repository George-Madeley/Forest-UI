"use client";
import Account from "@forest/ui/components/Account";
import authenticationContext from "@forest/ui/contexts/authenticationContext";
import sessionContext from "@forest/ui/contexts/sessionContext";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";

// In an app, pass `session` and `authentication` to `AppProvider` instead.
export default function App() {
  const [signedIn, setSignedIn] = useState(true);

  const session = useMemo(
    () => ({
      user: signedIn
        ? { name: "Ada Lovelace", email: "ada@example.com" }
        : null,
    }),
    [signedIn]
  );
  const authentication = useMemo(
    () => ({
      signIn: () => setSignedIn(true),
      signOut: () => setSignedIn(false),
    }),
    []
  );

  return (
    <authenticationContext.Provider value={authentication}>
      <sessionContext.Provider value={session}>
        <Paper variant="outlined">
          <Stack
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between", p: 1 }}
          >
            <Typography sx={{ pl: 1 }}>My App</Typography>
            <Account />
          </Stack>
        </Paper>
      </sessionContext.Provider>
    </authenticationContext.Provider>
  );
}
