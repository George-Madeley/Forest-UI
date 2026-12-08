// app/(signed-in)/layout.tsx: every page in the (signed-in) group is guarded.
// The root layout wraps the app in NextAppProviderApp.
"use client";
import AuthGuard from "@forest/ui/components/AuthGuard";
import { PropsWithChildren, useSyncExternalStore } from "react";

// Your app's own check: `undefined` until it is known.
const useIsSignedIn = () =>
  useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem("token") !== null,
    () => undefined
  );

export default function SignedInLayout({ children }: PropsWithChildren) {
  return <AuthGuard isAuthenticated={useIsSignedIn()}>{children}</AuthGuard>;
}
