"use client";

import { useContext } from "react";

import routerContext from "../../contexts/routerContext";

/**
 * Returns the router provided by the nearest `RouterProvider`.
 *
 * @returns The {@link routerContext} value.
 * @throws If called outside a `RouterProvider`.
 */
export default function useRouter() {
  /** The active router. */
  const ctx = useContext(routerContext);

  if (ctx === undefined) {
    throw new Error(
      "`useRouter()` hook can only be used in the `<RouterProvider>` component"
    );
  }

  return ctx;
}
