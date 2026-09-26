"use client";
import NextPagesProvider from "@forest/ui/providers/AppProvider/NextAppProviderPages";
import { createTheme } from "@mui/material/styles";
import { PropsWithChildren } from "react";

const theme = createTheme();

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="en">
      <body>
        <NextPagesProvider theme={theme}>{children}</NextPagesProvider>
      </body>
    </html>
  );
}
