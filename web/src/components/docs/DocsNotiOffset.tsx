"use client";

import { notiProviderClasses } from "@forest/ui/providers/NotiProvider";
import GlobalStyles from "@mui/material/GlobalStyles";

/**
 * Props of {@link DocsNotiOffset}.
 */
interface DocsNotiOffsetProps {
  /**
   * Width of the docs sidebar, in pixels.
   */
  sidebarWidth: number;
}

/**
 * Moves notifications right of the docs sidebar while a docs page is shown,
 * from the `md` breakpoint up, where the sidebar is always open.
 */
export default function DocsNotiOffset({ sidebarWidth }: DocsNotiOffsetProps) {
  const container = `.${notiProviderClasses.container}`;
  return (
    <GlobalStyles
      styles={(theme) => ({
        // Doubled to outrank the container's own styles.
        [`${container}${container}`]: {
          [theme.breakpoints.up("md")]: { left: sidebarWidth + 20 },
        },
      })}
    />
  );
}
