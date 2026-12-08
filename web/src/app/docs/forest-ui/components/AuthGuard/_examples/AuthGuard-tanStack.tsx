import AuthGuard from "@forest/ui/components/AuthGuard";
import TanStackRouterAppProvider from "@forest/ui/providers/AppProvider/TanStackRouterAppProvider";
import { createTheme } from "@mui/material/styles";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { useSyncExternalStore } from "react";

const theme = createTheme();

// Your app's own check: `undefined` until it is known.
const useIsSignedIn = () =>
  useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem("token") !== null,
    () => undefined
  );

const rootRoute = createRootRoute({
  component: () => (
    <TanStackRouterAppProvider theme={theme}>
      <Outlet />
    </TanStackRouterAppProvider>
  ),
});

function SignedIn() {
  return (
    <AuthGuard isAuthenticated={useIsSignedIn()}>
      <Outlet />
    </AuthGuard>
  );
}

// A pathless layout route: its children are guarded.
const signedInRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "signed-in",
  component: SignedIn,
});

const devicesRoute = createRoute({
  getParentRoute: () => signedInRoute,
  path: "/devices",
  component: () => <div>Devices</div>,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => <div>Sign in</div>,
});

const router = createRouter({
  routeTree: rootRoute.addChildren([
    signedInRoute.addChildren([devicesRoute]),
    loginRoute,
  ]),
});

export default function App() {
  return <RouterProvider router={router} />;
}
