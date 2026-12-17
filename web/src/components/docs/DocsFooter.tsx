"use client";

import { NavigationPageItem } from "@forest/ui/types/navigation";
import { getItemTitle } from "@forest/ui/utils/navigation";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CircleIcon from "@mui/icons-material/Circle";
import EditIcon from "@mui/icons-material/Edit";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Route } from "next";
import { usePathname } from "next/navigation";

import DocsCopyMarkdownButton from "~/components/docs/DocsCopyMarkdownButton";
import NextLink from "~/components/NextLink";
import { GITHUB_LINK, PORTFOLIO_LINK } from "~/constants/links";
import useGuideProgress from "~/hooks/useGuideProgress";
import branding from "~/styles/branding";
import { RouteNavigationMap } from "~/utils/flattenNavigation";

interface DocsFooterProps<TRoute extends string> {
  /**
   * The previous and next page of each route.
   */
  flatNavigation?: RouteNavigationMap<TRoute>;
  /**
   * Whether the page's source is MDX, which gets an "Edit this page" link and
   * a "Copy page as Markdown" button.
   */
  editable?: boolean;
  /**
   * Whether the page is a step the reader can mark as complete.
   */
  completable?: boolean;
  /**
   * Hides the brand, repo and version row, e.g. under a site-wide footer.
   */
  hideBranding?: boolean;
}

/**
 * A card linking to the page before or after this one.
 */
function PageLink<TRoute extends string>(props: {
  item: NavigationPageItem<TRoute>;
  label: string;
  align: "left" | "right";
}) {
  return (
    <Paper sx={{ height: "100%", borderRadius: 3 }} variant="outlined">
      <CardActionArea
        component={NextLink}
        href={props.item.href as Route}
        sx={{ height: "100%", p: 2, borderRadius: 3, textAlign: props.align }}
      >
        <Typography color="text.secondary" variant="caption">
          {props.label}
        </Typography>
        <Typography color="primary" sx={{ fontWeight: 600 }}>
          {getItemTitle(props.item)}
        </Typography>
      </CardActionArea>
    </Paper>
  );
}

/**
 * The foot of a docs page or guide: marking a step as complete, editing the
 * page or copying it as markdown, the pages either side in `flatNavigation`,
 * and the brand with links to the repo, the author's portfolio and GitHub.
 */
export default function DocsFooter<TRoute extends string>({
  flatNavigation,
  editable,
  completable,
  hideBranding,
}: DocsFooterProps<TRoute>) {
  const pathname = usePathname() as TRoute;
  const { prev, next } = flatNavigation?.[pathname] ?? {};
  const { completed, toggle } = useGuideProgress();
  const done = completed.includes(pathname);

  return (
    <Stack spacing={3} sx={{ m: 1, mt: 7, pb: 3, justifySelf: "end" }}>
      {completable && (
        <Button
          aria-pressed={done}
          color={done ? "success" : "primary"}
          onClick={() => toggle(pathname)}
          startIcon={done ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
          sx={{ alignSelf: "flex-start" }}
          variant={done ? "contained" : "outlined"}
        >
          {done ? "Step complete" : "Mark step as complete"}
        </Button>
      )}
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
          <DocsCopyMarkdownButton route={pathname} />
        </Stack>
      )}
      {(next || prev) && (
        <>
          <Divider flexItem />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              {prev && <PageLink align="left" item={prev} label="Previous" />}
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              {next && <PageLink align="right" item={next} label="Next" />}
            </Grid>
          </Grid>
        </>
      )}
      {!hideBranding && (
        <>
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
                sx={{ textTransform: "none" }}
              >
                {branding.title}
              </Button>
              <CircleIcon
                color="primary"
                sx={{ height: "unset", aspectRatio: 1, width: "0.5rem" }}
              />
              <Button
                endIcon={<ArrowOutwardIcon />}
                href={GITHUB_LINK}
                sx={{ textTransform: "none" }}
              >
                Repo
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <IconButton
                aria-label="Portfolio"
                href={PORTFOLIO_LINK}
                sx={{ color: "text.secondary" }}
              >
                <LanguageIcon />
              </IconButton>
              <IconButton
                aria-label="GitHub"
                href={GITHUB_LINK}
                sx={{ color: "text.secondary" }}
              >
                <GitHubIcon />
              </IconButton>
              <Typography sx={{ p: 1 }}>
                v{process.env.NEXT_PUBLIC_APP_VERSION || "0.0.0"}
              </Typography>
            </Stack>
          </Stack>
        </>
      )}
    </Stack>
  );
}
