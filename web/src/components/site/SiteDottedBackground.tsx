"use client";

import getDots from "@forest/ui/styles/getDots";
import Stack from "@mui/material/Stack";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";

/**
 * Props of {@link SiteDottedBackground}.
 */
export interface SiteDottedBackgroundProps extends PropsWithChildren {
  /**
   * The only page to show the dots on, for a layout shared with other pages.
   * Shows them on every page when left out.
   */
  pathname?: Route;
}

/**
 * Full-height page wrapper with the home page's dots background.
 */
export default function SiteDottedBackground({
  children,
  pathname,
}: SiteDottedBackgroundProps) {
  const current = usePathname();
  if (pathname && current !== pathname) return children;
  return (
    <Stack
      sx={(theme) => ({
        ...getDots(theme, undefined, 2, 35),
        minHeight: "100vh",
      })}
    >
      {children}
    </Stack>
  );
}
