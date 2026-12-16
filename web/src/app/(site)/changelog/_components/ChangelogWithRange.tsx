"use client";

import { Suspense, useMemo } from "react";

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
 * upgrade's changes can be shared as a link. The static page has no query, so
 * it renders every release until the range is read.
 */
export default function ChangelogWithRange({
  markdown,
}: ChangelogWithRangeProps) {
  // Inside this client component, so the page sends the markdown only once.
  return (
    <Suspense fallback={<ChangelogView markdown={markdown} />}>
      <ChangelogFromParams markdown={markdown} />
    </Suspense>
  );
}

/**
 * The changelog with the range in the query, which needs a `Suspense`
 * boundary above it.
 */
function ChangelogFromParams({ markdown }: ChangelogWithRangeProps) {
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
