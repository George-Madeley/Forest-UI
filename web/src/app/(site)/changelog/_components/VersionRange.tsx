"use client";

import InfoLabel from "@forest/ui/components/InfoLabel";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { compareVersions } from "~/utils/changelog";

import type { ChangelogRange } from "./ChangelogView";

interface VersionRangeProps {
  /** Every released version, newest first. */
  versions: string[];
  range: ChangelogRange;
  onChange: (range: ChangelogRange) => void;
}

/** Value of the "any version" option; a select can't hold `undefined`. */
const ANY = "";

/** Shows the "any version" option, whose value is empty, as the selection. */
const selectSlotProps = {
  select: { displayEmpty: true },
  inputLabel: { shrink: true },
};

/**
 * Picks the versions of an upgrade: the one you're on, and the one you're
 * moving to. Each list only offers versions that keep the range the right
 * way round.
 */
export default function VersionRange({
  versions,
  range,
  onChange,
}: VersionRangeProps) {
  const set = (key: keyof ChangelogRange, value: string) =>
    onChange({ ...range, [key]: value === ANY ? undefined : value });

  return (
    <InfoLabel
      info="Shows the releases after the version you're on, up to and including the one you're upgrading to."
      label="Versions"
    >
      <Stack
        aria-label="Versions"
        direction="row"
        role="group"
        sx={{ gap: 1, flexWrap: "wrap", width: "100%" }}
      >
        <TextField
          label="Upgrading from"
          onChange={(event) => set("from", event.target.value)}
          select
          size="small"
          slotProps={selectSlotProps}
          sx={{ minWidth: 160, flex: 1 }}
          value={range.from ?? ANY}
        >
          <MenuItem value={ANY}>Any version</MenuItem>
          {versions
            .filter(
              (version) => !range.to || compareVersions(version, range.to) < 0
            )
            .map((version) => (
              <MenuItem key={version} value={version}>
                {version}
              </MenuItem>
            ))}
        </TextField>
        <TextField
          label="To"
          onChange={(event) => set("to", event.target.value)}
          select
          size="small"
          slotProps={selectSlotProps}
          sx={{ minWidth: 160, flex: 1 }}
          value={range.to ?? ANY}
        >
          <MenuItem value={ANY}>Latest</MenuItem>
          {versions
            .filter(
              (version) =>
                !range.from || compareVersions(version, range.from) > 0
            )
            .map((version) => (
              <MenuItem key={version} value={version}>
                {version}
              </MenuItem>
            ))}
        </TextField>
      </Stack>
    </InfoLabel>
  );
}
