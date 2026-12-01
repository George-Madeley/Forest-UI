import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import authenticationContext, {
  Authentication,
} from "../../contexts/authenticationContext";
import useAuthentication from "./useAuthentication";

describe("useAuthentication", () => {
  it("throws outside its provider", () => {
    expect(() => renderHook(() => useAuthentication())).toThrow(
      /useAuthentication/
    );
  });

  it("returns the authentication from the context", () => {
    /** The provided context value. */
    const value = {
      signIn: vi.fn(),
      signOut: vi.fn(),
    } satisfies Authentication;

    /**
     * Provides the context value.
     *
     * @param props - The children.
     * @returns The children inside the provider.
     */
    const wrapper = (props: PropsWithChildren) => (
      <authenticationContext.Provider value={value}>
        {props.children}
      </authenticationContext.Provider>
    );

    expect(
      renderHook(() => useAuthentication(), { wrapper }).result.current
    ).toBe(value);
  });
});
