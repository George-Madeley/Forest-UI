import TanStackRouterAppProvider from "@forest/ui/providers/AppProvider/TanStackRouterAppProvider";
import {
  createRootRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";

import theme from "~/theme";

const rootRoute = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <TanStackRouterAppProvider theme={theme}>
      <Outlet />
    </TanStackRouterAppProvider>
  );
}

const router = createRouter({
  routeTree: rootRoute,
});

export default function App() {
  return <RouterProvider router={router} />;
}
