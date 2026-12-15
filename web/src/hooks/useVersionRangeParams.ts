"use client";

import useSsr from "@forest/ui/hooks/useSsr";
import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { VersionRangeValue } from "~/components/VersionRange";

/**
 * An upgrade's versions kept in the page's `?from=` and `?to=`, so it can be
 * shared as a link. Needs a `Suspense` boundary above it.
 *
 * @returns The range, and a function that sets it.
 */
export default function useVersionRangeParams(): [
  VersionRangeValue,
  (range: VersionRangeValue) => void,
] {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  // Pages are prerendered without a query, so the range waits for hydration
  // to avoid a mismatch.
  const ssr = useSsr();
  const range: VersionRangeValue = ssr
    ? {}
    : {
        from: searchParams.get("from") ?? undefined,
        to: searchParams.get("to") ?? undefined,
      };

  const setRange = ({ from, to }: VersionRangeValue) => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    const query = params.size ? `?${params}` : "";
    router.replace(`${pathname}${query}` as Route, { scroll: false });
  };

  return [range, setRange];
}
