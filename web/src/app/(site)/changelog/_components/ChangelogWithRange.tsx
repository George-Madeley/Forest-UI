"use client";

import { useMemo } from "react";

import useVersionRangeParams from "~/hooks/useVersionRangeParams";
import { parseChangelog } from "~/utils/changelog";

import ChangelogView from "./ChangelogView";

interface ChangelogWithRangeProps {
  /**
   * The contents of `CHANGELOG.md`.
   */
  markdown: string;
}

/**
 * The changelog with its version range kept in `?from=` and `?to=`, so an
 * upgrade's changes can be shared as a link.
 */
export default function ChangelogWithRange({
  markdown,
}: ChangelogWithRangeProps) {
  /** The released versions. */
  const versions = useMemo(
    () => parseChangelog(markdown).map((release) => release.version),
    [markdown]
  );
  const [range, setRange] = useVersionRangeParams(versions);
  return (
    <ChangelogView markdown={markdown} onRangeChange={setRange} range={range} />
  );
}
