"use client";

import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import CallSplitIcon from "@mui/icons-material/CallSplit";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FolderIcon from "@mui/icons-material/Folder";
import HubIcon from "@mui/icons-material/Hub";
import WidgetsIcon from "@mui/icons-material/Widgets";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { motion } from "motion/react";
import { ReactNode } from "react";

interface Milestone {
  icon: ReactNode;
  title: string;
  /** When it happened, where the repo's history records it. */
  when?: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    icon: <FolderIcon />,
    title: "A folder of common components",
    description:
      "It started as a folder of components shared by the GUIs of a single app.",
  },
  {
    icon: <ContentCopyIcon />,
    title: "Copied, then changed",
    description:
      "When the next app needed them, the components were copied across and gradually reshaped to suit its GUI. Two copies, drifting apart.",
  },
  {
    icon: <WidgetsIcon />,
    title: "New components for new apps",
    description:
      "Over the next year, a new set of components grew that other apps would need too.",
  },
  {
    icon: <CallSplitIcon />,
    title: "One repo instead of more copies",
    when: "June 2025",
    description:
      "Rather than copy them again, the components moved into a repo of their own, added to each app as a submodule. Every app stays in sync, and a bug fixed once is fixed everywhere.",
  },
  {
    icon: <HubIcon />,
    title: "More than components",
    when: "February 2026: 1.0.0",
    description:
      "Hooks, providers, systems and utilities followed, then this documentation site, and the first versioned release.",
  },
  {
    icon: <AutoStoriesIcon />,
    title: "A home for web development",
    description:
      "Today Forest-UI is a family of packages (maps, forms, shared configs, a Claude Code plugin) along with guides for building web apps on them.",
  },
];

/**
 * Why Forest-UI exists: the history from shared folder to library family.
 *
 * @returns The section.
 */
export default function OriginStory() {
  return (
    <Stack
      aria-labelledby="origin-story-title"
      component="section"
      sx={{ gap: { xs: 3, md: 5 } }}
    >
      <Grid container spacing={{ xs: 3, md: 6 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack sx={{ gap: 1.5, position: { md: "sticky" }, top: 32 }}>
            <Chip
              color="primary"
              label="Our story"
              size="small"
              sx={{ alignSelf: "flex-start", fontWeight: 600 }}
              variant="outlined"
            />
            <Typography
              component="h2"
              id="origin-story-title"
              sx={{ fontWeight: 700 }}
              variant="h4"
            >
              Why Forest-UI exists
            </Typography>
            <Typography color="text.secondary">
              Every app needed the same buttons, layouts, maps and forms, and
              each one was building its own. Forest-UI started as a way to write
              them once and share them, so a fix in one app reaches all of them.
            </Typography>
            <Typography color="text.secondary">
              It was started by George Madeley, a software developer, to stop
              building the same components again for every app.
            </Typography>
            <Typography color="text.secondary">
              The idea behind it hasn&apos;t changed: code that&apos;s shared is
              code that gets better for everyone. A bug fixed once is fixed in
              every product, an accessibility improvement reaches every user,
              and a pattern that works in one app is there, ready to use, in the
              next.
            </Typography>
            <Typography color="text.secondary">
              Today Forest-UI is a family of packages and a one-stop shop for
              frontend work: the component library, maps, forms, shared tool
              configs and a Claude Code plugin that knows them all. Alongside
              the code sit tutorials and guides on building frontend
              applications, from choosing libraries to laying out a new project.
            </Typography>
            <Typography color="text.secondary">
              And it&apos;s still growing. Each new app adds components worth
              sharing, and each release makes the next app quicker to build,
              easier to use and more consistent with the rest. The aim is
              simple: when an app needs something for the web, Forest-UI should
              already have it.
            </Typography>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0 }}>
            {milestones.map((milestone, index) => (
              <Box
                component={motion.li}
                initial={{ opacity: 0, y: 16 }}
                key={milestone.title}
                sx={{ display: "flex", gap: 2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true, margin: "-80px" }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Stack sx={{ alignItems: "center" }}>
                  <Paper
                    sx={{
                      display: "grid",
                      placeItems: "center",
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      borderRadius: "50%",
                      color: "primary.main",
                      borderColor: "primary.main",
                    }}
                    variant="outlined"
                  >
                    {milestone.icon}
                  </Paper>
                  {index < milestones.length - 1 && (
                    <Box
                      sx={{ flex: 1, width: 2, my: 0.5, bgcolor: "divider" }}
                    />
                  )}
                </Stack>
                <Stack sx={{ gap: 0.5, pb: 4, pt: 1 }}>
                  {milestone.when && (
                    <Typography
                      color="primary"
                      sx={{ fontWeight: 600, lineHeight: 1.5 }}
                      variant="overline"
                    >
                      {milestone.when}
                    </Typography>
                  )}
                  <Typography
                    component="h3"
                    sx={{ fontWeight: 600 }}
                    variant="subtitle1"
                  >
                    {milestone.title}
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    {milestone.description}
                  </Typography>
                </Stack>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Stack>
  );
}
