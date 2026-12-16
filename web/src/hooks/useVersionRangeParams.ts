"use client";

import useSsr from "@forest/ui/hooks/useSsr";
import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { MigrationVersionRangeValue } from "~/components/migration/MigrationVersionRange";

/**
 * An upgrade's versions kept in the page's `?from=` and `?to=`, so it can be
 * shared as a link. Needs a `Suspense` boundary above it.
 *
 * @param versions - The versions the range can pick; a query value that isn't
 * one of them is ignored.
 * @returns The range, and a function that sets it.
 */
export default function useVersionRangeParams(
  versions: readonly string[]
): [MigrationVersionRangeValue, (range: MigrationVersionRangeValue) => void] {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  // Pages are prerendered without a query, so the range waits for hydration
  // to avoid a mismatch.
  const ssr = useSsr();
  /**
   * Reads a query parameter, when it is a known version.
   *
   * @param name - The parameter.
   * @returns The version, if known.
   */
  const param = (name: "from" | "to") => {
    /** The parameter's value. */
    const value = searchParams.get(name);
    return value !== null && versions.includes(value) ? value : undefined;
  };
  const range: MigrationVersionRangeValue = ssr
    ? {}
    : { from: param("from"), to: param("to") };

  const setRange = ({ from, to }: MigrationVersionRangeValue) => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    const query = params.size ? `?${params}` : "";
    router.replace(`${pathname}${query}` as Route, { scroll: false });
  };

  return [range, setRange];
}
