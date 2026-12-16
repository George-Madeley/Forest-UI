import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import ContentsGrid from "~/components/contents/ContentsGrid";
import GuideSteps from "~/components/guides/GuideSteps";
import NextLink from "~/components/NextLink";
import { guideTracks } from "~/constants/links";

import { guideArticles, guideSteps } from "./item";

export default function Page() {
  const walkthrough = guideTracks.find((track) => track.ordered)!;
  const steps = guideArticles[walkthrough.id];
  const otherTracks = guideTracks.filter((track) => !track.ordered);

  return (
    <Container component="main" disableGutters>
      <Stack sx={{ gap: 10 }}>
        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{ alignItems: "center" }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack sx={{ gap: 2 }}>
              <Chip
                color="primary"
                label="Guides"
                size="small"
                sx={{ alignSelf: "flex-start", fontWeight: 600 }}
                variant="outlined"
              />
              <Typography component="h1" sx={{ fontWeight: 700 }} variant="h2">
                Web development with Forest UI
              </Typography>
              <Typography color="text.secondary" variant="subtitle1">
                Where to learn, which libraries Forest UI apps use and why, and
                how to set up and structure a new frontend so it looks and works
                like the rest. Read an article on its own, or follow the
                walkthrough from an empty folder to a running app.
              </Typography>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3, borderRadius: 4 }} variant="outlined">
              <Stack sx={{ gap: 2 }}>
                <Stack direction="row" sx={{ gap: 1.5, alignItems: "center" }}>
                  <Box sx={{ display: "flex", color: "primary.main" }}>
                    {walkthrough.icon}
                  </Box>
                  <Typography
                    component="h2"
                    sx={{ fontWeight: 700 }}
                    variant="h5"
                  >
                    {walkthrough.title}
                  </Typography>
                </Stack>
                <Typography color="text.secondary">
                  {walkthrough.description}
                </Typography>
                {steps.length ? (
                  <GuideSteps articles={guideSteps(walkthrough.id)} compact />
                ) : (
                  <Typography color="text.secondary" variant="body2">
                    The steps are being written.
                  </Typography>
                )}
                <Button
                  component={NextLink}
                  endIcon={<ArrowForwardIcon />}
                  href={steps[0]?.href ?? walkthrough.href}
                  sx={{ alignSelf: "flex-start" }}
                  variant="contained"
                >
                  Start the walkthrough
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
        {otherTracks.map((track) => (
          <Stack component="section" key={track.id} sx={{ gap: 3 }}>
            <Stack sx={{ gap: 1 }}>
              <Stack direction="row" sx={{ gap: 1.5, alignItems: "center" }}>
                <Box sx={{ display: "flex", color: "primary.main" }}>
                  {track.icon}
                </Box>
                <Typography
                  component="h2"
                  sx={{ fontWeight: 700 }}
                  variant="h4"
                >
                  {track.title}
                </Typography>
                <Chip label={guideArticles[track.id].length} size="small" />
              </Stack>
              <Typography color="text.secondary">
                {track.description}
              </Typography>
            </Stack>
            {guideArticles[track.id].length ? (
              <ContentsGrid items={guideArticles[track.id]} />
            ) : (
              <Typography color="text.secondary" variant="body2">
                The articles of this track are being written.
              </Typography>
            )}
          </Stack>
        ))}
      </Stack>
    </Container>
  );
}
