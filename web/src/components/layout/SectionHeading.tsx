"use client";

import useClipboard from "@forest/ui/hooks/useClipboard";
import CheckIcon from "@mui/icons-material/Check";
import LinkIcon from "@mui/icons-material/Link";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography, { TypographyProps } from "@mui/material/Typography";
import { useEffect, useRef } from "react";

import { Heading } from "~/contexts/tocContext";
import { useTocRegistry } from "~/hooks/useToc";

interface SectionHeadingProps extends Omit<TypographyProps, "variant"> {
  id: NonNullable<TypographyProps["id"]>;
  level?: Heading["level"];
}

/**
 * The typography variant of a heading level.
 *
 * @param level - The heading's level, 0 for an `h2`.
 * @returns The variant.
 */
function levelToVariant(
  level: Heading["level"]
): NonNullable<TypographyProps["variant"]> {
  switch (level) {
    case 0:
      return "h5";
    case 1:
      return "h6";
    case 2:
      return "subtitle1";
    default:
      return "subtitle2";
  }
}

export default function SectionHeading({
  children,
  id,
  level = 0,
  sx,
  ...typographyProps
}: SectionHeadingProps) {
  const registerHeading = useTocRegistry();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { canCopy, copied, copy } = useClipboard();

  useEffect(() => {
    if (!headingRef.current) return;
    return registerHeading({ id, title: children, level }, headingRef.current);
  }, [registerHeading, id, children, level]);

  const copyLink = () => {
    const url = new URL(window.location.href);
    url.hash = id;
    history.replaceState(history.state, "", url);
    void copy(url.toString());
  };

  return (
    <Box
      sx={{
        position: "relative",
        "&:hover .SectionHeading-copy, & .SectionHeading-copy:focus-visible": {
          opacity: 1,
        },
      }}
    >
      <Typography
        component={`h${Math.min(level + 2, 6)}`}
        id={id}
        ref={headingRef}
        sx={[{ scrollMarginTop: 24 }, ...(Array.isArray(sx) ? sx : [sx])]}
        variant={levelToVariant(level)}
        {...typographyProps}
      >
        {children}
      </Typography>
      {canCopy && (
        <Tooltip placement="top" title={copied ? "Copied" : "Copy link"}>
          <IconButton
            aria-describedby={id}
            aria-label={
              typeof children === "string"
                ? `Copy link to ${children}`
                : "Copy link"
            }
            className="SectionHeading-copy"
            onClick={copyLink}
            size="small"
            sx={{
              display: { xs: "none", md: "inline-flex" },
              position: "absolute",
              right: "100%",
              bottom: 0,
              opacity: 0,
              transition: (theme) => theme.transitions.create("opacity"),
            }}
          >
            {copied ? (
              <CheckIcon fontSize="inherit" />
            ) : (
              <LinkIcon fontSize="inherit" />
            )}
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
