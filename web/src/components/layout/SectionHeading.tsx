"use client";

import Typography, { TypographyProps } from "@mui/material/Typography";
import { useCallback, useEffect } from "react";
import { useOnInView } from "react-intersection-observer";

import { Heading } from "~/contexts/tocContext";
import useToc from "~/hooks/useToc";

interface SectionHeadingProps extends Omit<TypographyProps, "variant"> {
  id: NonNullable<TypographyProps["id"]>;
  level?: Heading["level"];
}

export default function SectionHeading({
  children,
  id,
  level = 0,
  ...typographyProps
}: SectionHeadingProps) {
  const { registerHeading, setVisible, rootRef } = useToc();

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
      title: children,
      id: id,
      level,
    });
  });

  const trackingRef = useOnInView(
    (inView, entry) => {
      if (inView) {
        setVisible((prev) => [...prev, entry]);
      } else {
        setVisible((prev) =>
          prev.filter((e) => e.target.id !== entry.target.id)
        );
      }
    },
    {
      // eslint-disable-next-line react-hooks/refs
      root: rootRef?.current,
    }
  );

  return (
    <Typography
      component={`h${Math.min(level + 2, 6)}`}
      id={id}
      ref={trackingRef}
      variant={levelToVariant(level)}
      {...typographyProps}
    >
      {children}
    </Typography>
  );
}
