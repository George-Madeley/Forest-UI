import { PropsWithChildren } from "react";
import { describe, expect, it } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import sessionContext, { Session } from "../../contexts/sessionContext";
import useSession from "./useSession";

describe("useSession", () => {
  it("returns null without a provider", () => {
    expect(renderHook(() => useSession()).result.current).toBeNull();
  });

  it("returns the session from the context", () => {
    /** The provided session. */
    const session: Session = { user: { name: "Ada" } };

    /**
     * Provides the session.
     *
     * @param props - The children.
     * @returns The children inside the provider.
     */
    const wrapper = (props: PropsWithChildren) => (
      <sessionContext.Provider value={session}>
        {props.children}
      </sessionContext.Provider>
    );

    expect(renderHook(() => useSession(), { wrapper }).result.current).toBe(
      session
    );
  });
});
