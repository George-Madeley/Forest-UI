"use client";

import useVersionRangeParams from "~/hooks/useVersionRangeParams";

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
  const [range, setRange] = useVersionRangeParams();
  return (
    <ChangelogView markdown={markdown} onRangeChange={setRange} range={range} />
  );
}
