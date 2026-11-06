import "./globals.css";
import "katex/dist/katex.min.css";

import NextAppProvider from "@forest/ui/providers/AppProvider/NextAppProvider";
import DialogsProvider from "@forest/ui/providers/DialogsProvider";
import LinearProgress from "@mui/material/LinearProgress";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import type { Metadata, Viewport } from "next";
import { ReactNode, Suspense } from "react";

import theme from "~/styles/theme";

export const metadata: Metadata = {
  title: { default: "Forest-UI", template: "%s | Forest-UI" },
  description:
    "A collection of React and TypeScript functions and components to aid to the development of web-based products",
  keywords: [
    "React",
    "TypeScript",
    "UI components",
    "web development",
    "component library",
  ],
  authors: [{ name: "George Madeley" }],
  creator: "George Madeley",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function Layout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <Suspense fallback={<LinearProgress />}>
            <NextAppProvider theme={theme}>
              <DialogsProvider>{children}</DialogsProvider>
            </NextAppProvider>
          </Suspense>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
