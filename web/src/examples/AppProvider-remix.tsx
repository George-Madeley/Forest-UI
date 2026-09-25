import RemixAppProvider from "@forest/ui/providers/AppProvider/RemixAppProvider";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";

import theme from "~/theme";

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
