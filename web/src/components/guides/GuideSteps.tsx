"use client";

import CheckIcon from "@mui/icons-material/Check";
import Box from "@mui/material/Box";
import CardActionArea from "@mui/material/CardActionArea";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";

import NextLink from "~/components/NextLink";
import useGuideProgress from "~/hooks/useGuideProgress";

/**
 * A step, with only what crosses from the server: no icon or illustration.
 */
export interface GuideStep {
  href: Route;
  title: string;
  description?: string;
}

interface GuideStepsProps {
  articles: GuideStep[];
  /** Show only the titles, e.g. in a card. */
  compact?: boolean;
}

/**
 * The steps of an ordered track, numbered and ticked once done, under how far
 * through the reader is.
 */
export default function GuideSteps({ articles, compact }: GuideStepsProps) {
  const { completed } = useGuideProgress();
  const done = articles.filter((article) =>
    completed.includes(article.href)
  ).length;

  return (
    <Stack sx={{ gap: 2 }}>
      <Stack sx={{ gap: 0.5 }}>
        <Typography color="text.secondary" variant="body2">
          {done} of {articles.length} steps complete
        </Typography>
        <LinearProgress
          aria-label="Steps complete"
          sx={{ borderRadius: 1 }}
          value={(done / articles.length) * 100}
          variant="determinate"
        />
      </Stack>
      <Stack component="ol" sx={{ gap: compact ? 1 : 1.5, m: 0, p: 0 }}>
        {articles.map((article, index) => {
          const complete = completed.includes(article.href);
          return (
            <Paper
              component="li"
              key={article.href}
              sx={{ listStyle: "none", borderRadius: 3 }}
              variant="outlined"
            >
              <CardActionArea
                component={NextLink}
                href={article.href}
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  gap: 2,
                  p: compact ? 1.5 : 2,
                  borderRadius: 3,
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    border: 1,
                    borderColor: complete ? "success.main" : "primary.main",
                    bgcolor: complete ? "success.main" : "transparent",
                    color: complete ? "success.contrastText" : "primary.main",
                    fontWeight: 600,
                  }}
                >
                  {complete ? <CheckIcon fontSize="small" /> : index + 1}
                </Box>
                <Stack sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600 }}>
                    {article.title}
                    {complete && (
                      <Box component="span" sx={visuallyHidden}>
                        {" "}
                        (complete)
                      </Box>
                    )}
                  </Typography>
                  {!compact && article.description && (
                    <Typography color="text.secondary" variant="body2">
                      {article.description}
                    </Typography>
                  )}
                </Stack>
              </CardActionArea>
            </Paper>
          );
        })}
      </Stack>
    </Stack>
  );
}

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
} as const;
