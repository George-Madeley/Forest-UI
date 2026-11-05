"use client";
import RemixAppProvider from "@forest/ui/providers/AppProvider/RemixAppProvider";
import { createTheme } from "@mui/material/styles";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

const theme = createTheme();

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <RemixAppProvider theme={theme}>
          <Outlet />
        </RemixAppProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
