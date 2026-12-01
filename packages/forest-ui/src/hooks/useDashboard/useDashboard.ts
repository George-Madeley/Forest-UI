"use client";

import { useContext } from "react";

import dashboardContext from "../../contexts/dashboardContext";

/**
 * Returns the dashboard layout state, such as the drawer state and viewport.
 *
 * @returns The {@link dashboardContext} value.
 * @throws If called outside a `Dashboard`.
 */
export default function useDashboard() {
  /** Dashboard layout state. */
  const ctx = useContext(dashboardContext);

  if (ctx === undefined)
    throw new Error(
      "`useDashboard` can only be used in a child component of `Dashboard`"
    );

  return ctx;
}
