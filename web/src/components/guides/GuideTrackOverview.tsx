import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";

import { guideArticles, guideSteps } from "~/app/guides/item";
import ContentsGrid from "~/components/contents/ContentsGrid";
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
 * A track's page, under the title the layout adds: what it covers, then its
 * articles, as numbered steps when they're read in order and as cards
 * otherwise.
 */
export default function GuideTrackOverview(props: GuideTrackOverviewProps) {
  const track = guideTracks.find((item) => item.id === props.track)!;
  const articles = guideArticles[track.id];

  return (
    <Stack sx={{ gap: 4 }}>
      <Typography color="text.secondary" variant="subtitle1">
        {track.description}
      </Typography>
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
