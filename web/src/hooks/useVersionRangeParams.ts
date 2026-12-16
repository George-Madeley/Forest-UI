"use client";

import useSsr from "@forest/ui/hooks/useSsr";
import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { MigrationVersionRangeValue } from "~/components/migration/MigrationVersionRange";

/**
 * An upgrade's versions kept in the page's `?from=` and `?to=`, so it can be
 * shared as a link. Needs a `Suspense` boundary above it.
 *
 * @returns The range, and a function that sets it.
 */
export default function useVersionRangeParams(): [
  MigrationVersionRangeValue,
  (range: MigrationVersionRangeValue) => void,
] {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  // Pages are prerendered without a query, so the range waits for hydration
  // to avoid a mismatch.
  const ssr = useSsr();
  const range: MigrationVersionRangeValue = ssr
    ? {}
    : {
        from: searchParams.get("from") ?? undefined,
        to: searchParams.get("to") ?? undefined,
      };

  const setRange = ({ from, to }: MigrationVersionRangeValue) => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    const query = params.size ? `?${params}` : "";
    router.replace(`${pathname}${query}` as Route, { scroll: false });
  };

  return [range, setRange];
}
