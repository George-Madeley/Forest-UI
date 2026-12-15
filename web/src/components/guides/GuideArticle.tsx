import ScheduleIcon from "@mui/icons-material/Schedule";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PropsWithChildren } from "react";

import { guideArticles, GuideLocation } from "~/app/guides/item";
import NextLink from "~/components/NextLink";

import GuideArticleFooter from "./GuideArticleFooter";

interface GuideArticleProps extends PropsWithChildren {
  location: GuideLocation;
  /** How long the article takes to read. */
  minutes: number;
}

/**
 * A guide: its track, title, description and reading time, then the content,
 * then links to the articles either side.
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
        <Breadcrumbs aria-label="Breadcrumbs">
          <Link component={NextLink} href="/guides" underline="hover">
            Guides
          </Link>
          <Link component={NextLink} href={track.href} underline="hover">
            {track.title}
          </Link>
        </Breadcrumbs>
        <Typography
          component="h1"
          sx={{ fontWeight: 700, fontSize: { xs: "2.25rem", md: undefined } }}
          variant="h3"
        >
          {article.title}
        </Typography>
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
      <GuideArticleFooter
        href={article.href}
        ordered={Boolean(track.ordered)}
      />
    </Stack>
  );
}
