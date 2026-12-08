import AuthGuard from "@forest/ui/components/AuthGuard";
import ReactRouterAppProvider from "@forest/ui/providers/AppProvider/ReactRouterAppProvider";
import { createTheme } from "@mui/material/styles";
import { useSyncExternalStore } from "react";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";

const theme = createTheme();

// Your app's own check: `undefined` until it is known.
const useIsSignedIn = () =>
  useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem("token") !== null,
    () => undefined
  );

function Protected() {
  return (
    <AuthGuard isAuthenticated={useIsSignedIn()}>
      <Outlet />
    </AuthGuard>
  );
}

const router = createBrowserRouter([
  {
    element: (
      <ReactRouterAppProvider theme={theme}>
        <Outlet />
      </ReactRouterAppProvider>
    ),
    children: [
      { path: "/login", element: <div>Sign in</div> },
      {
        element: <Protected />,
        children: [{ path: "/devices", element: <div>Devices</div> }],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
