import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import NextLink from "~/components/NextLink";
import { guideTracks } from "~/constants/links";

import { guideArticles } from "../guides/item";

/**
 * The web development guides: a card per track, and a way into the
 * walkthrough.
 *
 * @returns The section.
 */
export default function ShowcaseGuides() {
  const walkthrough = guideTracks.find((track) => track.ordered)!;

  return (
    <Stack
      aria-labelledby="guides-showcase-title"
      component="section"
      sx={{ gap: { xs: 3, md: 5 } }}
    >
      <Stack sx={{ gap: 1.5, maxWidth: 680 }}>
        <Chip
          color="primary"
          label="Guides"
          size="small"
          sx={{ alignSelf: "flex-start", fontWeight: 600 }}
          variant="outlined"
        />
        <Typography
          component="h2"
          id="guides-showcase-title"
          sx={{ fontWeight: 700 }}
          variant="h4"
        >
          Learn how Forest UI builds for the web
        </Typography>
        <Typography color="text.secondary">
          New to web development, or new to Forest UI? The guides cover where to
          learn, which libraries our apps use and why, and how to set up a
          frontend that fits in with the rest, step by step.
        </Typography>
      </Stack>
      <Grid component="ul" container spacing={2} sx={{ m: 0, p: 0 }}>
        {guideTracks.map((track) => {
          const count = guideArticles[track.id].length;
          return (
            <Grid
              component="li"
              key={track.id}
              size={{ xs: 12, sm: 6, md: 3 }}
              sx={{ listStyle: "none" }}
            >
              <Paper
                sx={{ height: "100%", borderRadius: 4 }}
                variant="outlined"
              >
                <CardActionArea
                  component={NextLink}
                  href={track.href}
                  sx={{
                    height: "100%",
                    p: 3,
                    borderRadius: 4,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "flex-start",
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      p: 1,
                      borderRadius: 2,
                      border: 1,
                      borderColor: "divider",
                      color: "primary.main",
                    }}
                  >
                    {track.icon}
                  </Box>
                  <Typography
                    component="h3"
                    sx={{ fontWeight: 600 }}
                    variant="h6"
                  >
                    {track.title}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    sx={{ flex: 1 }}
                    variant="body2"
                  >
                    {track.description}
                  </Typography>
                  <Typography color="primary" variant="caption">
                    {track.ordered
                      ? `${count} ${count === 1 ? "step" : "steps"}`
                      : `${count} ${count === 1 ? "article" : "articles"}`}
                  </Typography>
                </CardActionArea>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
      <Stack direction="row" sx={{ gap: 2, flexWrap: "wrap" }}>
        <Button
          component={NextLink}
          endIcon={<ArrowForwardIcon />}
          href={guideArticles[walkthrough.id][0]?.href ?? walkthrough.href}
          variant="contained"
        >
          Start a project
        </Button>
        <Button component={NextLink} href="/guides" variant="outlined">
          Browse all guides
        </Button>
      </Stack>
    </Stack>
  );
}
