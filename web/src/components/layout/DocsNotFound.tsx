import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import Error404 from "~/components/images/Error404";
import NextLink from "~/components/NextLink";
import { docsLibraries, DocsLibraryId } from "~/constants/libraries";

interface DocsNotFoundProps {
  /**
   * The library whose docs the missing page was under.
   */
  library: DocsLibraryId;
}

/**
 * A missing docs page, shown inside the library's docs so its navigation and
 * search stay to hand.
 */
export default function DocsNotFound({ library }: DocsNotFoundProps) {
  const { title, href } = docsLibraries.find(({ id }) => id === library)!;

  return (
    <Stack sx={{ alignItems: "center", gap: 3, py: 4, textAlign: "center" }}>
      <Box sx={{ width: "100%", maxWidth: 420 }}>
        <Error404 />
      </Box>
      <Typography component="h1" variant="h5">
        This page isn&apos;t in the {title} docs
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 420 }}>
        It may have moved or been renamed. Search for it above, or go back to
        the start of the docs.
      </Typography>
      <Button
        component={NextLink}
        href={href}
        startIcon={<ArrowBackIcon />}
        variant="contained"
      >
        {title} docs
      </Button>
    </Stack>
  );
}
