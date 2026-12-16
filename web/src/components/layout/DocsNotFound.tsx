import ErrorReport from "@forest/ui/components/ErrorReport";
import visuallyHidden from "@forest/ui/styles/visuallyHidden";
import Box from "@mui/material/Box";

import { DocsLibraryId, docsLinks } from "~/constants/links";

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
  const { title, href } = docsLinks.find(({ id }) => id === library)!;

  return (
    <>
      {/* The inline card's title is an h2, so the page needs its own h1. */}
      <Box component="h1" sx={visuallyHidden}>
        Page not found
      </Box>
      <ErrorReport
        code={404}
        homeHref={href}
        message="It may have moved or been renamed. Search for it above, or go back to the start of the docs."
        sx={{ maxWidth: 560, mx: "auto", my: 4 }}
        title={`This page isn't in the ${title} docs`}
      />
    </>
  );
}
