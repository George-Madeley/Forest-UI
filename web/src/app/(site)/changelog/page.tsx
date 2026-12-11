import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { readFileSync } from "fs";
import type { Metadata } from "next";
import { resolve } from "path";

import ChangelogView from "./_components/ChangelogView";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every release of the Forest UI libraries, the Claude plugin and the docs site.",
};

export const dynamic = "force-static";

export default function Page() {
  // Next runs builds from `web`.
  const changelog = readFileSync(
    resolve(process.cwd(), "..", "CHANGELOG.md"),
    "utf8"
  );

  return (
    <Stack spacing={2}>
      <Stack spacing={1}>
        <Typography component="h1" variant="h4">
          Changelog
        </Typography>
        <Typography color="text.secondary" variant="subtitle1">
          Every release of the libraries, the Claude plugin and the docs site,
          newest first. semantic-release writes it from the commits, and it runs
          up to the version of this site.
        </Typography>
      </Stack>
      <ChangelogView markdown={changelog} />
    </Stack>
  );
}
