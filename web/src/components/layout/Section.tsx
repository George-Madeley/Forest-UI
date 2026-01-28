"use client";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PropsWithChildren, useCallback, useEffect } from "react";

import { Heading } from "~/contexts/tocContext";
import useToc from "~/hooks/useToc";

interface SectionProps extends PropsWithChildren, Heading {}

export default function Section({
  title,
  id,
  level,
  variant = "h5",
  children,
}: SectionProps) {
  const { registerHeading } = useToc();

  const variantToLevel = useCallback((variant: Heading["variant"]) => {
    switch (variant) {
      case "h5":
        return 0;
      case "h6":
        return 1;
      default:
        return 0;
    }
  }, []);

  useEffect(() => {
    registerHeading({
      title,
      id,
      level: level ?? variantToLevel(variant),
      variant,
    });
  });

  return (
    <Stack gap={2} id={id}>
      <Typography variant={variant}>{title}</Typography>
      {children}
    </Stack>
  );
}
