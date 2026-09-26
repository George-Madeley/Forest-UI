"use client";
import NextAppProvider from "@forest/ui/providers/AppProvider/NextAppProviderPages";
import { createTheme } from "@mui/material/styles";
import { PropsWithChildren } from "react";

const theme = createTheme();

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="en">
      <body>
        <NextAppProvider theme={theme}>{children}</NextAppProvider>
      </body>
    </html>
  );
}
