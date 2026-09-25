import ReactRouterAppProvider from "@forest/ui/providers/AppProvider/ReactRouterAppProvider";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";

import theme from "~/theme";

function RootLayout() {
  return (
    <ReactRouterAppProvider theme={theme}>
      <Outlet />
    </ReactRouterAppProvider>
  );
}

function HomePage() {
  return <div>Home page</div>;
}

function SettingsPage() {
  return <div>Settings page</div>;
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/settings",
        element: <SettingsPage />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
