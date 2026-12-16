import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

import { MigrationRelease } from "~/utils/migrations";

interface MigrationReleaseChipsProps {
  release: MigrationRelease;
}

/**
 * A release's date, and whether it breaks the API or isn't out yet.
 */
export default function MigrationReleaseChips({
  release,
}: MigrationReleaseChipsProps) {
  return (
    <Stack direction="row" sx={{ gap: 1, flexWrap: "wrap" }}>
      {release.date && (
        <Chip
          label={`Released ${release.date}`}
          size="small"
          variant="outlined"
        />
      )}
      {release.upcoming && (
        <Chip
          color="info"
          label="Not released yet"
          size="small"
          sx={{ bgcolor: "info.dark" }}
        />
      )}
      {release.breaking && (
        <Chip
          color="error"
          label="Breaking changes"
          size="small"
          sx={{ bgcolor: "error.dark" }}
        />
      )}
      {!release.href && (
        <Chip label="No guide yet" size="small" variant="outlined" />
      )}
    </Stack>
  );
}
