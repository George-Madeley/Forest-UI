import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";

import MarkdownFile from "~/components/MarkdownFile";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every release of the Forest UI libraries, the Claude plugin and the docs site.",
};

export const dynamic = "force-static";

/**
 * Moves each release heading's compare link onto a line under it, as the
 * table of contents links to the heading and links can't nest.
 *
 * @param markdown - The changelog.
 * @returns The changelog with plain release headings.
 */
const unlinkHeadings = (markdown: string) =>
  markdown.replace(
    /^(#{1,6}) \[([^\]]+)\]\(([^)]+)\)(.*)$/gm,
    "$1 $2$4\n\n[Changes since the previous release]($3)"
  );

export default function Page() {
  return (
    <Stack spacing={4}>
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
      <MarkdownFile
        path="CHANGELOG.md"
        tocDepth={1}
        transform={unlinkHeadings}
      />
    </Stack>
  );
}
