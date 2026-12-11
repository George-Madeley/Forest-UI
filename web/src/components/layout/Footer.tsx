"use client";

import { getItemTitle } from "@forest/ui/utils/navigation";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CircleIcon from "@mui/icons-material/Circle";
import EditIcon from "@mui/icons-material/Edit";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { CSSObject } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { usePathname } from "next/navigation";

import NextLink from "~/components/NextLink";
import { GITHUB_LINK, PORTFOLIO_LINK } from "~/constants/links";
import branding from "~/styles/branding";
import { RouteNavigationMap } from "~/utils/flattenNavigation";

import CopyMarkdownButton from "./CopyMarkdownButton";

interface FooterProps<TRoute extends string> {
  flatNavigation?: RouteNavigationMap<TRoute>;
  /**
   * Whether the page's source is MDX, which gets an "Edit this page" link and
   * a "Copy page as Markdown" button.
   */
  editable?: boolean;
}

/**
 * A footer that renders a pagination of the previous and next pages in the
 * order defined by the toolpad/core `navigation` object. Also renders links to
 * the author's portfolio and GitHub.
 */
export default function Footer<TRoute extends string>({
  flatNavigation = {} as RouteNavigationMap<TRoute>,
  editable,
}: FooterProps<TRoute>) {
  /**
   * Gets the current pathname to index the `flatNavigation` object to get the
   * previous and next routes.
   */
  const pathname = usePathname() as TRoute;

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
    <Stack spacing={1} sx={{ m: 1, mt: 7, justifySelf: "end" }}>
      {editable && (
        <Stack
          direction="row"
          sx={{ gap: 1, flexWrap: "wrap", justifyContent: "space-between" }}
        >
          <Button
            href={`${GITHUB_LINK}/_edit/release/web/src/app${pathname}/content.mdx`}
            rel="noopener noreferrer"
            size="small"
            startIcon={<EditIcon />}
            sx={{ textTransform: "none" }}
            target="_blank"
          >
            Edit this page on GitHub
          </Button>
          <CopyMarkdownButton route={pathname} />
        </Stack>
      )}
      {(next || prev) && (
        <>
          <Divider flexItem />
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent,
            }}
          >
            {prev && (
              <Button
                LinkComponent={NextLink}
                href={prev.href}
                size="small"
                startIcon={<ChevronLeftIcon />}
                sx={{
                  textTransform: "none",
                }}
                variant="text"
              >
                {getItemTitle(prev)}
              </Button>
            )}
            {next && (
              <Button
                LinkComponent={NextLink}
                endIcon={<ChevronRightIcon />}
                href={next.href}
                size="small"
                sx={{
                  textTransform: "none",
                }}
                variant="text"
              >
                {getItemTitle(next)}
              </Button>
            )}
          </Stack>
        </>
      )}
      <Divider flexItem />
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Stack direction="row" spacing={1}>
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
            href={GITHUB_LINK}
            sx={{
              textTransform: "none",
            }}
          >
            Repo
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <IconButton
            aria-label="Portfolio"
            href={PORTFOLIO_LINK}
            sx={{
              color: "text.secondary",
            }}
          >
            <LanguageIcon />
          </IconButton>
          <IconButton
            aria-label="GitHub"
            href={GITHUB_LINK}
            sx={{
              color: "text.secondary",
            }}
          >
            <GitHubIcon />
          </IconButton>
          <Typography sx={{ p: 1 }}>
            v{process.env.NEXT_PUBLIC_APP_VERSION || "0.0.0"}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
}
