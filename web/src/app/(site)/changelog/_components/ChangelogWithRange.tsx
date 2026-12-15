"use client";

import useSsr from "@forest/ui/hooks/useSsr";
import type { Route } from "next";
import { useRouter, useSearchParams } from "next/navigation";

import ChangelogView, { ChangelogRange } from "./ChangelogView";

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
  const searchParams = useSearchParams();
  const router = useRouter();
  // The page is prerendered without a query, so the range waits for
  // hydration to avoid a mismatch.
  const ssr = useSsr();
  const range: ChangelogRange = ssr
    ? {}
    : {
        from: searchParams.get("from") ?? undefined,
        to: searchParams.get("to") ?? undefined,
      };

  const setRange = ({ from, to }: ChangelogRange) => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    const query = params.size ? `?${params}` : "";
    router.replace(`/changelog${query}` as Route, { scroll: false });
  };

  return (
    <ChangelogView markdown={markdown} onRangeChange={setRange} range={range} />
  );
}
