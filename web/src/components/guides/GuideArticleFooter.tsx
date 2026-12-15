"use client";

import { NavigationPageItem } from "@forest/ui/types/navigation";
import { getItemTitle } from "@forest/ui/utils/navigation";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";

import { guideFlatNavigation } from "~/app/guides/item";
import CopyMarkdownButton from "~/components/layout/CopyMarkdownButton";
import NextLink from "~/components/NextLink";
import { GITHUB_LINK } from "~/constants/links";
import useGuideProgress from "~/hooks/useGuideProgress";

interface GuideArticleFooterProps {
  href: Route;
  /** Whether the article is a step of an ordered track, with progress kept. */
  ordered: boolean;
}

/**
 * A card linking to the article before or after this one.
 */
function PageLink(props: {
  item: NavigationPageItem<Route>;
  label: string;
  align: "left" | "right";
}) {
  return (
    <Paper sx={{ height: "100%", borderRadius: 3 }} variant="outlined">
      <CardActionArea
        component={NextLink}
        href={props.item.href}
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
 * The foot of a guide: marking a step as done, editing the page or copying it
 * as markdown, and the articles either side.
 */
export default function GuideArticleFooter({
  href,
  ordered,
}: GuideArticleFooterProps) {
  const { completed, toggle } = useGuideProgress();
  const done = completed.includes(href);
  const { prev, next } = guideFlatNavigation[href] ?? {};

  return (
    <Stack sx={{ gap: 3, mt: 4 }}>
      {ordered && (
        <Button
          aria-pressed={done}
          color={done ? "success" : "primary"}
          onClick={() => toggle(href)}
          startIcon={done ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
          sx={{ alignSelf: "flex-start" }}
          variant={done ? "contained" : "outlined"}
        >
          {done ? "Step complete" : "Mark step as complete"}
        </Button>
      )}
      <Stack
        direction="row"
        sx={{ gap: 1, flexWrap: "wrap", justifyContent: "space-between" }}
      >
        <Button
          href={`${GITHUB_LINK}/_edit/release/web/src/app${href}/content.mdx`}
          rel="noopener noreferrer"
          size="small"
          startIcon={<EditIcon />}
          sx={{ textTransform: "none" }}
          target="_blank"
        >
          Edit this page on GitHub
        </Button>
        <CopyMarkdownButton route={href} />
      </Stack>
      {(prev || next) && (
        <>
          <Divider />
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
    </Stack>
  );
}
