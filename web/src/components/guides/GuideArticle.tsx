import ScheduleIcon from "@mui/icons-material/Schedule";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PropsWithChildren } from "react";

import { guideArticles, GuideLocation } from "~/app/guides/item";

interface GuideArticleProps extends PropsWithChildren {
  location: GuideLocation;
  /** How long the article takes to read. */
  minutes: number;
}

/**
 * A guide's description and reading time above its content. The layout adds
 * the title, breadcrumbs and footer.
 */
export default function GuideArticle({
  location: { track, article, index },
  minutes,
  children,
}: GuideArticleProps) {
  const steps = guideArticles[track.id].length;

  return (
    <Stack component="article" sx={{ gap: 4 }}>
      <Stack sx={{ gap: 1.5 }}>
        {article.description && (
          <Typography color="text.secondary" variant="subtitle1">
            {article.description}
          </Typography>
        )}
        <Stack
          direction="row"
          sx={{ gap: 2, flexWrap: "wrap", alignItems: "center" }}
        >
          {track.ordered && (
            <Chip
              color="primary"
              label={`Step ${index + 1} of ${steps}`}
              size="small"
              variant="outlined"
            />
          )}
          <Stack
            direction="row"
            sx={{ gap: 0.5, alignItems: "center", color: "text.secondary" }}
          >
            <ScheduleIcon fontSize="small" />
            <Typography variant="body2">{minutes} min read</Typography>
          </Stack>
        </Stack>
      </Stack>
      {children}
    </Stack>
  );
}
