"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AnimatePresence, motion } from "motion/react";
import type { Route } from "next";
import { useState } from "react";

import NextLink from "~/components/NextLink";

/**
 * A preset, as an app's config file uses it.
 */
interface ConfigFile {
  /** The app's config file. */
  file: string;
  /** The tool the preset configures. */
  tool: string;
  /** The tool's own site. */
  toolHref: string;
  /** The preset's docs page. */
  href: Route;
  /** The config file's contents. */
  code: string;
  /** Why the preset sets what it does. */
  reasons: string[];
}

const files: ConfigFile[] = [
  {
    file: "eslint.config.ts",
    tool: "ESLint",
    toolHref: "https://eslint.org/",
    href: "/docs/forest-config/eslint",
    code: `import forestEslint from "@forest/config/eslint";

export default [
  ...forestEslint({ ignores: ["src/legacy/"] }),
];`,
    reasons: [
      "Bans @mui and @forest/ui barrel imports, which load far more than the module you need.",
      "Sorts imports and enforces the Rules of Hooks, so code reads the same in every app.",
      "Flags the deprecated prototype helpers and names the function to call instead.",
    ],
  },
  {
    file: "package.json",
    tool: "Prettier",
    toolHref: "https://prettier.io/",
    href: "/docs/forest-config/prettier",
    code: `{
  "name": "my-app",
  "prettier": "@forest/config/prettier"
}`,
    reasons: [
      "LF line endings, so files saved on Windows don't show as fully changed.",
      "ES5 trailing commas: adding an item changes one line, not two.",
      "80 columns, which read well side by side in diffs.",
    ],
  },
  {
    file: "knip.ts",
    tool: "Knip",
    toolHref: "https://knip.dev/",
    href: "/docs/forest-config/knip",
    code: `import forestKnip from "@forest/config/knip";

export default forestKnip({
  entry: ["scripts/*.ts"],
});`,
    reasons: [
      "Finds unused files, exports and dependencies before they pile up.",
      "Skips generated gRPC code and the forest-ui submodule, which aren't yours to prune.",
    ],
  },
  {
    file: "tsconfig.json",
    tool: "TypeScript",
    toolHref: "https://www.typescriptlang.org/",
    href: "/docs/forest-config/typescript",
    code: `{
  "extends": "@forest/config/tsconfig/app",
  "compilerOptions": {
    "paths": { "~/*": ["./src/*"] }
  },
  "include": ["src"]
}`,
    reasons: [
      "strict, plus unused locals and parameters, to catch mistakes at compile time.",
      "noEmit with bundler resolution: Vite builds, TypeScript only checks.",
      "A node variant for scripts and config files that Node runs.",
    ],
  },
  {
    file: "vite.config.ts",
    tool: "Vite",
    toolHref: "https://vite.dev/",
    href: "/docs/forest-config/vite",
    code: `import forestUi from "@forest/config/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    forestUi({
      source: "imports/forest-ui",
      proxy: { "/api": { env: "API_URL" } },
      appVersion: true,
      gzip: true,
    }),
  ],
});`,
    reasons: [
      "Loads forest-ui from the submodule's source, so changes show without a build.",
      "One copy of React, Emotion and MUI, so hooks work and the theme applies.",
      "Proxies the API from an env variable, defines APP_VERSION and gzips the build.",
    ],
  },
  {
    file: "vitest.config.ts",
    tool: "Vitest",
    toolHref: "https://vitest.dev/",
    href: "/docs/forest-config/vitest",
    code: `import forestVitest from "@forest/config/vitest";
import { mergeConfig } from "vitest/config";

import viteConfig from "./vite.config";

export default mergeConfig(viteConfig, forestVitest());`,
    reasons: [
      "jsdom, with jest-dom's matchers loaded for every test.",
      "Stubs for matchMedia and ResizeObserver, which MUI needs and jsdom lacks.",
      "Mocks cleared and restored between tests, so no test leaks into the next.",
    ],
  },
];

/** The tab a key moves to from `index` of `count`, by the WAI-ARIA tabs pattern. */
const tabKeys: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

/**
 * An editor showing each preset in the config file an app would write, one
 * tab per file, on a dark background whatever the site's colour scheme.
 */
function EditorMock(props: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const current = files[props.selected];
  return (
    <Paper
      elevation={8}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
        bgcolor: "#0d1117",
        // Dark mode tints elevated paper lighter; the editor stays black.
        backgroundImage: "none",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack
        aria-label="Config files"
        direction="row"
        role="tablist"
        sx={{
          overflowX: "auto",
          borderBottom: "1px solid rgba(255 255 255 / 0.08)",
        }}
      >
        {files.map((file, index) => {
          const active = index === props.selected;
          return (
            <ButtonBase
              aria-controls="config-showcase-panel"
              aria-selected={active}
              id={`config-showcase-tab-${index}`}
              key={file.file}
              onClick={() => props.onSelect(index)}
              onKeyDown={(event) => {
                const next = tabKeys[event.key]?.(index, files.length);
                if (next === undefined) return;
                event.preventDefault();
                props.onSelect(next);
                document.getElementById(`config-showcase-tab-${next}`)?.focus();
              }}
              role="tab"
              sx={{
                px: 2,
                py: 1.25,
                flexShrink: 0,
                fontFamily: "monospace",
                fontSize: 13,
                color: active ? "#e6edf3" : "#9da7b3",
                bgcolor: active ? "rgba(255 255 255 / 0.06)" : "transparent",
                borderBottom: 2,
                borderColor: active ? "primary.main" : "transparent",
                "&:hover": { color: "#e6edf3" },
                "&.Mui-focusVisible": {
                  outline: "2px solid #e6edf3",
                  outlineOffset: -2,
                },
              }}
              tabIndex={active ? 0 : -1}
            >
              {file.file}
            </ButtonBase>
          );
        })}
      </Stack>
      <Box
        aria-labelledby={`config-showcase-tab-${props.selected}`}
        id="config-showcase-panel"
        role="tabpanel"
        sx={{ flex: 1, minHeight: 300, p: { xs: 2, sm: 3 } }}
        tabIndex={0}
      >
        <AnimatePresence mode="wait">
          <motion.div
            animate="visible"
            exit={{ opacity: 0 }}
            initial="hidden"
            key={current.file}
            transition={{ staggerChildren: 0.05 }}
          >
            <Box
              component="pre"
              sx={{
                m: 0,
                fontFamily: "monospace",
                fontSize: { xs: 12, sm: 14 },
                lineHeight: 1.8,
                color: "#e6edf3",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {current.code.split("\n").map((line, index) => (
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
                      color: line.includes("@forest/config")
                        ? "#d2a8ff"
                        : "inherit",
                    }}
                  >
                    {line || " "}
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </AnimatePresence>
      </Box>
    </Paper>
  );
}

/**
 * Home page section introducing Forest Config: each preset in the config
 * file an app writes, and why it sets what it does.
 */
export default function ShowcaseConfig() {
  const [selected, setSelected] = useState(0);
  const current = files[selected];

  return (
    <Stack component="section" sx={{ gap: { xs: 3, md: 5 } }}>
      <Stack sx={{ gap: 1.5, maxWidth: 680 }}>
        <Chip
          color="primary"
          label="Forest Config"
          size="small"
          sx={{ alignSelf: "flex-start", fontWeight: 600 }}
          variant="outlined"
        />
        <Typography component="h2" sx={{ fontWeight: 700 }} variant="h4">
          One setup, every app
        </Typography>
        <Typography color="text.secondary">
          Shared ESLint, Prettier, Knip, TypeScript, Vite and Vitest presets for
          apps that use Forest UI. Each app&apos;s config shrinks to what makes
          it different, and every option comes with the reason it&apos;s set.
        </Typography>
      </Stack>
      <Grid container spacing={{ xs: 2, md: 4 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <EditorMock onSelect={setSelected} selected={selected} />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper
            sx={{
              borderRadius: 4,
              p: { xs: 2, sm: 3 },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              border: 1,
              borderColor: "divider",
            }}
            variant="outlined"
          >
            <Typography sx={{ fontWeight: 600 }} variant="subtitle1">
              Why it&apos;s set: {current.tool}
            </Typography>
            <AnimatePresence mode="wait">
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                initial={{ opacity: 0, y: 8 }}
                key={current.file}
                transition={{ duration: 0.25 }}
              >
                <Stack component="ul" sx={{ gap: 1.5, m: 0, p: 0 }}>
                  {current.reasons.map((reason) => (
                    <Stack
                      component="li"
                      direction="row"
                      key={reason}
                      sx={{ gap: 1.5, listStyle: "none" }}
                    >
                      <CheckCircleIcon
                        color="primary"
                        fontSize="small"
                        sx={{ mt: 0.25 }}
                      />
                      <Typography color="text.secondary" variant="body2">
                        {reason}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </motion.div>
            </AnimatePresence>
            <Stack
              direction="row"
              sx={{ gap: 2, mt: "auto", flexWrap: "wrap", pt: 1 }}
            >
              <Link component={NextLink} href={current.href} variant="body2">
                The {current.tool} preset
              </Link>
              <Link
                href={current.toolHref}
                rel="noreferrer"
                sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                target="_blank"
                variant="body2"
              >
                {current.tool}&apos;s docs
                <OpenInNewIcon sx={{ fontSize: 14 }} />
              </Link>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
      <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 2 }}>
        <Button
          component={NextLink}
          endIcon={<ArrowForwardIcon />}
          href={"/docs/forest-config/installation" satisfies Route}
          variant="contained"
        >
          Set up Forest Config
        </Button>
      </Stack>
    </Stack>
  );
}
