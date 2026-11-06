"use client";
import useAuthentication from "@forest/ui/hooks/useAuthentication";
import useSession from "@forest/ui/hooks/useSession";
import ReactRouterAppProvider from "@forest/ui/providers/AppProvider/ReactRouterAppProvider";
import Button from "@mui/material/Button";
import { createTheme } from "@mui/material/styles";
import { PropsWithChildren, useMemo, useState } from "react";

const theme = createTheme({ cssVariables: true });

export default function App({ children }: PropsWithChildren) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );

  const session = useMemo(() => ({ user }), [user]);
  const authentication = useMemo(
    () => ({
      signIn: () => setUser({ name: "Ada Lovelace", email: "ada@example.com" }),
      signOut: () => setUser(null),
    }),
    []
  );

  return (
    <ReactRouterAppProvider
      authentication={authentication}
      session={session}
      theme={theme}
    >
      {children}
    </ReactRouterAppProvider>
  );
}

export function Greeting() {
  const session = useSession();
  const { signIn, signOut } = useAuthentication();

  return session?.user ? (
    <Button onClick={signOut}>Sign out {session.user.name}</Button>
  ) : (
    <Button onClick={signIn}>Sign in</Button>
  );
}
