"use client";

import NextLink from "next/link";
import branding from "~/styles/branding";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { CSSObject } from "@mui/material/styles";
import CircleIcon from "@mui/icons-material/Circle";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import { usePathname } from "next/navigation";
import { RouteNavigationMap } from "~/utils/flattenNavigation";

interface FooterProps {
  flatNavigation: RouteNavigationMap;
}

/**
 * A footer that renders a pagination of the previous and next pages in the
 * order defined by the toolpad/core `navigation` object. Also renders links to
 * the author's portfolio and GitHub.
 */
export default function Footer({ flatNavigation }: FooterProps) {
  /**
   * Gets the current pathname to index the `flatNavigation` object to get the
   * previous and next routes.
   */
  const pathname = usePathname();

  const { next, prev } = flatNavigation[pathname] ?? {
    next: undefined,
    prev: undefined,
  };

  // Adjust `justifyContent` based on if either `next` or `prev` is falsy to
  // ensure the buttons remain in the correct place
  let justifyContent: CSSObject["justifyContent"] = "space-between";
  if (!prev && next) justifyContent = "flex-end";
  else if (prev && !next) justifyContent = "flex-start";

  return (
    <Stack gap={1} sx={{ m: 1, mt: 7, justifySelf: "end" }}>
      {(next || prev) && (
        <>
          <Divider flexItem />
          <Stack
            direction="row"
            alignItems="center"
            justifyContent={justifyContent}
          >
            {prev && (
              <Button
                LinkComponent={NextLink}
                startIcon={<ChevronLeftIcon />}
                variant="text"
                href={prev.segment}
                size="small"
                sx={{
                  textTransform: "none",
                }}
              >
                {prev.title}
              </Button>
            )}
            {next && (
              <Button
                LinkComponent={NextLink}
                endIcon={<ChevronRightIcon />}
                variant="text"
                size="small"
                href={next.segment}
                sx={{
                  textTransform: "none",
                }}
              >
                {next.title}
              </Button>
            )}
          </Stack>
        </>
      )}
      <Divider flexItem />
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" gap={1}>
          <Button
            component={NextLink}
            href="/"
            startIcon={branding.logo}
            sx={{
              textTransform: "none",
            }}
          >
            {branding.title}
          </Button>
          <CircleIcon
            color="primary"
            sx={{
              height: "unset",
              aspectRatio: 1,
              width: "0.5rem",
            }}
          />
          <Button
            endIcon={<ArrowOutwardIcon />}
            href="https://github.com/George-Madeley/Forest-UI"
            sx={{
              textTransform: "none",
            }}
          >
            Repo
          </Button>
        </Stack>
        <Stack direction="row" gap={1} alignItems="center">
          <IconButton
            href="https://www.george-madeley-portfolio.co.uk/"
            sx={{
              color: "text.secondary",
            }}
          >
            <LanguageIcon />
          </IconButton>
          <IconButton
            href="https://github.com/George-Madeley/Forest-UI"
            sx={{
              color: "text.secondary",
            }}
          >
            <GitHubIcon />
          </IconButton>
        </Stack>
      </Stack>
    </Stack>
  );
}
