"use client";

import Stack from "@mui/material/Stack";
import Typography, { TypographyProps } from "@mui/material/Typography";
import { PropsWithChildren, useCallback, useEffect } from "react";

import { Heading } from "~/contexts/tocContext";
import useToc from "~/hooks/useToc";

interface SectionProps extends PropsWithChildren, Heading {}

export default function Section({
  title,
  id,
  level = 0,
  children,
}: SectionProps) {
  const { registerHeading } = useToc();

  const levelToVariant = useCallback(
    (variant: Heading["level"]): NonNullable<TypographyProps["variant"]> => {
      switch (variant) {
        case 0:
          return "h5";
        case 1:
          return "h6";
        case 2:
          return "subtitle1";
        default:
          return "subtitle2";
      }
    },
    []
  );

  useEffect(() => {
    registerHeading({
      title,
      id,
      level,
    });
  });

  return (
    <Stack gap={2} id={id}>
      <Typography variant={levelToVariant(level)}>{title}</Typography>
      {children}
    </Stack>
  );
}
