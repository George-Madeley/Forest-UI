import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { Suspense } from "react";

import { readChangelog } from "~/utils/readChangelog";

import ChangelogView from "./_components/ChangelogView";
import ChangelogWithRange from "./_components/ChangelogWithRange";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every release of the Forest UI libraries, the Claude plugin and the docs site.",
};

export const dynamic = "force-static";

export default function Page() {
  const changelog = readChangelog();

  return (
    <Stack spacing={2}>
      <Stack spacing={1}>
        <Typography component="h1" variant="h4">
          Changelog
        </Typography>
        <Typography color="text.secondary" component="p" variant="subtitle1">
          Every release of the libraries, the Claude plugin and the docs site,
          newest first. semantic-release writes it from the commits, and it runs
          up to the version of this site. Pick the version you&apos;re on to see
          what an upgrade brings.
        </Typography>
      </Stack>
      {/* The static page has no query, so it renders every release. */}
      <Suspense fallback={<ChangelogView markdown={changelog} />}>
        <ChangelogWithRange markdown={changelog} />
      </Suspense>
    </Stack>
  );
}
