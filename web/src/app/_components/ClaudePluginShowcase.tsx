"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import BuildIcon from "@mui/icons-material/Build";
import CableIcon from "@mui/icons-material/Cable";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import PsychologyIcon from "@mui/icons-material/Psychology";
import ShieldIcon from "@mui/icons-material/Shield";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { motion } from "motion/react";
import type { Route } from "next";
import { ReactNode } from "react";

import NextLink from "~/components/NextLink";

/**
 * A line of the mock Claude Code session.
 */
interface SessionLine {
  kind: "prompt" | "step" | "added" | "blocked" | "done";
  text: string;
}

const session: SessionLine[] = [
  { kind: "prompt", text: "Add an account menu to the dashboard toolbar" },
  {
    kind: "step",
    text: "Read skills/forest-ui/references/guides/components/Account.md",
  },
  { kind: "step", text: "Edit src/app/layout.tsx" },
  {
    kind: "added",
    text: 'import Account from "@forest/ui/components/Account";',
  },
  { kind: "added", text: "slots={{ toolbarActions: <Account /> }}" },
  { kind: "step", text: "Edit imports/forest-ui/packages/forest-ui/src/…" },
  {
    kind: "blocked",
    text: "Blocked: that file is in the forest-ui submodule",
  },
  { kind: "done", text: "Account added to DashboardLayout's toolbar" },
];

/**
 * Prefix and colour of each kind of session line, on the terminal's dark
 * background whatever the site's colour scheme.
 */
const lineStyles: Record<
  SessionLine["kind"],
  { prefix: string; color: string }
> = {
  prompt: { prefix: "❯", color: "#e6edf3" },
  step: { prefix: "●", color: "#9da7b3" },
  added: { prefix: "  +", color: "#7ee787" },
  blocked: { prefix: "  ✋", color: "#ffa198" },
  done: { prefix: "✓", color: "#d2a8ff" },
};

/**
 * A Claude Code session replayed line by line when it scrolls into view.
 */
function SessionMock() {
  return (
    <Paper
      elevation={8}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
        bgcolor: "#0d1117",
        // Dark mode tints elevated paper lighter; the terminal stays black.
        backgroundImage: "none",
        height: "100%",
      }}
    >
      <Stack
        direction="row"
        sx={{
          gap: 1,
          px: 2,
          py: 1.5,
          alignItems: "center",
          borderBottom: "1px solid rgba(255 255 255 / 0.08)",
        }}
      >
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <Box
            key={color}
            sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: color }}
          />
        ))}
        <Typography sx={{ ml: 1, color: "#9da7b3" }} variant="caption">
          claude — my-app
        </Typography>
      </Stack>
      <motion.div
        initial="hidden"
        transition={{ staggerChildren: 0.45, delayChildren: 0.3 }}
        viewport={{ once: true, amount: 0.4 }}
        whileInView="visible"
      >
        <Box
          sx={{
            p: { xs: 2, sm: 3 },
            fontFamily: "monospace",
            fontSize: { xs: 12, sm: 14 },
            lineHeight: 1.9,
          }}
        >
          {session.map((line, index) => {
            const { prefix, color } = lineStyles[line.kind];
            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -8 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <Box
                  component="span"
                  sx={{
                    color,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    fontWeight: line.kind === "prompt" ? 700 : 400,
                  }}
                >
                  {prefix} {line.text}
                </Box>
              </motion.div>
            );
          })}
        </Box>
      </motion.div>
    </Paper>
  );
}

/**
 * A box of the pipeline diagram.
 */
interface DiagramNode {
  x: number;
  y: number;
  width: number;
  label: string;
  caption?: string;
  accent?: boolean;
}

const diagramNodes: DiagramNode[] = [
  { x: 10, y: 40, width: 130, label: "TSDoc", caption: "every export" },
  { x: 10, y: 150, width: 130, label: "MDX pages", caption: "docs site" },
  { x: 190, y: 95, width: 140, label: "Generator", caption: "your version" },
  { x: 380, y: 40, width: 130, label: "Guides", caption: "references/" },
  { x: 380, y: 150, width: 130, label: "API", caption: "references/" },
  {
    x: 560,
    y: 95,
    width: 150,
    label: "Skills",
    caption: "Claude Code",
    accent: true,
  },
];

/**
 * Connections of the diagram, as SVG path data.
 */
const diagramLinks = [
  "M140 70 C 165 70, 165 125, 190 125",
  "M140 180 C 165 180, 165 125, 190 125",
  "M330 125 C 355 125, 355 70, 380 70",
  "M330 125 C 355 125, 355 180, 380 180",
  "M510 70 C 535 70, 535 125, 560 125",
  "M510 180 C 535 180, 535 125, 560 125",
];

const NODE_HEIGHT = 60;

/**
 * How the plugin's knowledge is made: the docs are generated, for the version
 * the project has, into the references its skills read.
 */
function PipelineDiagram() {
  return (
    <Box
      aria-label="TSDoc and the docs site's MDX pages are generated, for your version, into guides and an API reference that the plugin's skills read"
      component="svg"
      role="img"
      sx={{ width: "100%", height: "auto", display: "block" }}
      viewBox="0 0 720 250"
    >
      <defs>
        <linearGradient id="claude-plugin-accent" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--mui-palette-primary-light)" />
          <stop offset="1" stopColor="var(--mui-palette-primary-dark)" />
        </linearGradient>
      </defs>
      {diagramLinks.map((d, index) => (
        <g key={d}>
          <path
            d={d}
            fill="none"
            stroke="var(--mui-palette-divider)"
            strokeWidth={2}
          />
          <motion.path
            animate={{ strokeDashoffset: [0, -40] }}
            d={d}
            fill="none"
            stroke="var(--mui-palette-primary-main)"
            strokeDasharray="6 14"
            strokeLinecap="round"
            strokeWidth={2.5}
            transition={{
              duration: 1.6,
              ease: "linear",
              repeat: Infinity,
              delay: index * 0.1,
            }}
          />
        </g>
      ))}
      {diagramNodes.map((node, index) => (
        <motion.g
          initial={{ opacity: 0, y: 8 }}
          key={node.label}
          transition={{ duration: 0.4, delay: 0.15 * index }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <rect
            fill={
              node.accent
                ? "url(#claude-plugin-accent)"
                : "var(--mui-palette-background-paper)"
            }
            height={NODE_HEIGHT}
            rx={14}
            stroke={node.accent ? "none" : "var(--mui-palette-primary-main)"}
            strokeOpacity={0.5}
            width={node.width}
            x={node.x}
            y={node.y}
          />
          <text
            fill={
              node.accent
                ? "var(--mui-palette-primary-contrastText)"
                : "var(--mui-palette-text-primary)"
            }
            fontSize={17}
            fontWeight={700}
            textAnchor="middle"
            x={node.x + node.width / 2}
            y={node.y + 27}
          >
            {node.label}
          </text>
          {node.caption && (
            <text
              fill={
                node.accent
                  ? "var(--mui-palette-primary-contrastText)"
                  : "var(--mui-palette-text-secondary)"
              }
              fontFamily="monospace"
              fontSize={12}
              textAnchor="middle"
              x={node.x + node.width / 2}
              y={node.y + 46}
            >
              {node.caption}
            </text>
          )}
        </motion.g>
      ))}
    </Box>
  );
}

/**
 * A feature card of the section.
 */
interface PluginFeature {
  icon: ReactNode;
  title: string;
  description: string;
  /**
   * Commands or names to show as chips.
   */
  tags?: string[];
}

const features: PluginFeature[] = [
  {
    icon: <AutoStoriesIcon />,
    title: "Docs of your version",
    description:
      "Guides and an API reference generated from the exact forest-ui your project has, never a guess from MUI.",
    tags: ["references/"],
  },
  {
    icon: <PsychologyIcon />,
    title: "Library skills",
    description:
      "Teach Claude each library's import paths, peer dependencies, AppProvider adapters and client-only maps.",
    tags: ["forest-ui", "forest-geomap"],
  },
  {
    icon: <BuildIcon />,
    title: "Setup and upgrades",
    description:
      "Wire a project up in one command, and move to a new release with its breaking changes applied for you.",
    tags: ["/forest-ui:setup", "/forest-ui:upgrade"],
  },
  {
    icon: <ShieldIcon />,
    title: "Guard rails",
    description:
      "Hooks block edits to the submodule or installed packages, and flag peer dependencies out of range.",
    tags: ["PreToolUse", "SessionStart"],
  },
  {
    icon: <CloudOffIcon />,
    title: "Works offline",
    description:
      "Plain markdown and Node built-ins: no server to run, no network, nothing installed in the submodule.",
  },
  {
    icon: <CableIcon />,
    title: "Submodule or npm",
    description:
      "Ships with the libraries either way, and connects to Claude Code with a single command.",
    tags: ["npx forest-ui-claude"],
  },
];

/**
 * Home page section introducing the forest-ui Claude Code plugin: a replayed
 * session, how its docs are made, and its features.
 */
export default function ClaudePluginShowcase() {
  return (
    <Stack component="section" sx={{ gap: { xs: 3, md: 5 } }}>
      <Stack sx={{ gap: 1.5, maxWidth: 680 }}>
        <Chip
          color="primary"
          label="Forest UI Claude Plugin"
          size="small"
          sx={{ alignSelf: "flex-start", fontWeight: 600 }}
          variant="outlined"
        />
        <Typography component="h2" sx={{ fontWeight: 700 }} variant="h4">
          Claude, fluent in Forest UI
        </Typography>
        <Typography color="text.secondary">
          A Claude Code plugin that ships with the libraries. It reads the docs
          of the version you have, sets the libraries up, upgrades them, and
          keeps its hands off their source.
        </Typography>
      </Stack>
      <Grid container spacing={{ xs: 2, md: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SessionMock />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              borderRadius: 4,
              p: { xs: 2, sm: 3 },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 2,
              border: 1,
              borderColor: "divider",
            }}
            variant="outlined"
          >
            <Typography sx={{ fontWeight: 600 }} variant="subtitle1">
              Generated, never stale
            </Typography>
            <PipelineDiagram />
            <Typography color="text.secondary" variant="body2">
              The plugin&apos;s knowledge is built from the same TSDoc and pages
              as this site, for the version in your project, so Claude writes
              against the API you actually have.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        {features.map((feature, index) => (
          <Grid key={feature.title} size={{ xs: 12, sm: 6, md: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              style={{ height: "100%" }}
              transition={{ duration: 0.4, delay: 0.08 * index }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <Paper
                sx={{
                  p: 2.5,
                  height: "100%",
                  borderRadius: 3,
                  transition: "all 200ms",
                  "&:hover": {
                    borderColor: "primary.main",
                    transform: "translateY(-2px)",
                    boxShadow: 4,
                  },
                }}
                variant="outlined"
              >
                <Stack direction="row" sx={{ gap: 1.5, alignItems: "center" }}>
                  <Box
                    sx={{
                      display: "flex",
                      p: 1,
                      borderRadius: 2,
                      color: "primary.main",
                      bgcolor: "action.hover",
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography sx={{ fontWeight: 600 }} variant="subtitle1">
                    {feature.title}
                  </Typography>
                </Stack>
                <Typography
                  color="text.secondary"
                  sx={{ mt: 1.5 }}
                  variant="body2"
                >
                  {feature.description}
                </Typography>
                {feature.tags && (
                  <Stack
                    direction="row"
                    sx={{ gap: 1, mt: 1.5, flexWrap: "wrap" }}
                  >
                    {feature.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{ fontFamily: "monospace" }}
                      />
                    ))}
                  </Stack>
                )}
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
      <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 2 }}>
        <Button
          component={NextLink}
          endIcon={<ArrowForwardIcon />}
          href={"/docs/forest-ui/getting-started/ClaudePlugin" satisfies Route}
          variant="contained"
        >
          Connect the plugin
        </Button>
      </Stack>
    </Stack>
  );
}
