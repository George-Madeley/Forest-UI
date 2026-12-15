import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";

import { guideArticles, guideSteps } from "~/app/guides/item";
import ContentsGrid from "~/components/ContentsGrid";
import NextLink from "~/components/NextLink";
import { GuideTrackId, guideTracks } from "~/constants/links";

import GuideSteps from "./GuideSteps";

interface GuideTrackOverviewProps {
  track: GuideTrackId;
}

/**
 * The metadata of a track's page.
 *
 * @param id - The track.
 * @returns Its title and description.
 */
export function guideTrackMetadata(id: GuideTrackId): Metadata {
  const track = guideTracks.find((item) => item.id === id)!;
  return { title: track.title, description: track.description };
}

/**
 * A track's page: what it covers, then its articles, as numbered steps when
 * they're read in order and as cards otherwise.
 */
export default function GuideTrackOverview(props: GuideTrackOverviewProps) {
  const track = guideTracks.find((item) => item.id === props.track)!;
  const articles = guideArticles[track.id];

  return (
    <Stack sx={{ gap: 4 }}>
      <Stack sx={{ gap: 1.5 }}>
        <Breadcrumbs aria-label="Breadcrumbs">
          <Link component={NextLink} href="/guides" underline="hover">
            Guides
          </Link>
        </Breadcrumbs>
        <Stack direction="row" sx={{ gap: 1.5, alignItems: "center" }}>
          <Box sx={{ display: "flex", color: "primary.main" }}>
            {track.icon}
          </Box>
          <Typography component="h1" sx={{ fontWeight: 700 }} variant="h3">
            {track.title}
          </Typography>
        </Stack>
        <Typography color="text.secondary" variant="subtitle1">
          {track.description}
        </Typography>
      </Stack>
      {!articles.length ? (
        <Typography color="text.secondary">
          The articles of this track are being written.
        </Typography>
      ) : track.ordered ? (
        <GuideSteps articles={guideSteps(track.id)} />
      ) : (
        <ContentsGrid items={articles} />
      )}
    </Stack>
  );
}
