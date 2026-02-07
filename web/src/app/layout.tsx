import "./globals.css";
import "katex/dist/katex.min.css";

import LinearProgress from "@mui/material/LinearProgress";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { NextAppProvider } from "@toolpad/core/nextjs";
import type { Metadata } from "next";
import { Suspense } from "react";

import branding from "~/styles/branding";
import theme from "~/styles/theme";

import { forestUiNavItem } from "./forest-ui/item";

export const metadata: Metadata = {
  title: "Forest-UI",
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
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#ffffff",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <Suspense fallback={<LinearProgress />}>
            <NextAppProvider
              branding={branding}
              navigation={forestUiNavItem}
              theme={theme}
            >
              {children}
            </NextAppProvider>
          </Suspense>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
