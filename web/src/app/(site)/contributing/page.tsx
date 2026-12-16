import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";

import MarkdownFile from "~/components/markdown/MarkdownFile";

export const metadata: Metadata = {
  title: "Contributing",
  description:
    "How to set up, write, test, document and release changes to the Forest UI repository.",
};

export const dynamic = "force-static";

export default function Page() {
  return (
    <Stack spacing={4}>
      <Typography component="h1" variant="h4">
        Contributing
      </Typography>
      <MarkdownFile path="CONTRIBUTING.md" />
    </Stack>
  );
}
