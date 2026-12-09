"use client";

import getDots from "@forest/ui/styles/getDots";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

/**
 * Full-height page wrapper with the home page's dots background.
 */
export default function DottedBackground({ children }: PropsWithChildren) {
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
