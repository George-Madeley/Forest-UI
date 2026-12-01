import { PropsWithChildren } from "react";
import { describe, expect, it } from "vitest";

import { createTestRouter, renderHook } from "../../../tests/utils/render";
import routerContext from "../../contexts/routerContext";
import useRouter from "./useRouter";

describe("useRouter", () => {
  it("throws outside its provider", () => {
    expect(() => renderHook(() => useRouter())).toThrow(/useRouter/);
  });

  it("returns the router from the context", () => {
    /** The provided context value. */
    const value = createTestRouter();

    /**
     * Provides the context value.
     *
     * @param props - The children.
     * @returns The children inside the provider.
     */
    const wrapper = (props: PropsWithChildren) => (
      <routerContext.Provider value={value}>
        {props.children}
      </routerContext.Provider>
    );

    expect(renderHook(() => useRouter(), { wrapper }).result.current).toBe(
      value
    );
  });
});
