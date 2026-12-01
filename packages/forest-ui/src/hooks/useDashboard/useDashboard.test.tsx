import { PropsWithChildren } from "react";
import { describe, expect, it } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import dashboardContext, {
  DashboardContext,
} from "../../contexts/dashboardContext";
import useDashboard from "./useDashboard";

describe("useDashboard", () => {
  it("throws outside its provider", () => {
    expect(() => renderHook(() => useDashboard())).toThrow(/useDashboard/);
  });

  it("returns the dashboard state from the context", () => {
    /** The provided context value. */
    const value = {
      drawerState: "expanded",
      viewport: "desktop",
      drawerExpanded: true,
      hasExpanded: true,
      hasCollapsed: false,
      hasTransitions: true,
      drawerMiniWidth: 64,
      drawerExpandedWidth: 240,
    } satisfies DashboardContext;

    /**
     * Provides the context value.
     *
     * @param props - The children.
     * @returns The children inside the provider.
     */
    const wrapper = (props: PropsWithChildren) => (
      <dashboardContext.Provider value={value}>
        {props.children}
      </dashboardContext.Provider>
    );

    expect(renderHook(() => useDashboard(), { wrapper }).result.current).toBe(
      value
    );
  });
});
