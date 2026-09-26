"use client";
import ReactRouterAppProvider from "@forest/ui/providers/AppProvider/ReactRouterAppProvider";
import { createTheme } from "@mui/material/styles";
import { Outlet, RouterProvider } from "react-router";

const theme = createTheme();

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

// @ts-expect-error unknown variable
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
