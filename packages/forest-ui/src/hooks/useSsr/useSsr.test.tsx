import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useSsr from "./useSsr";

/** Values `useSsr` returned, in render order. */
let renders: boolean[] = [];

/**
 * Records and shows the value of `useSsr`.
 *
 * @returns `ssr` or `client`.
 */
function Probe() {
  /** Whether this render is on the server or hydrating. */
  const ssr = useSsr();
  renders.push(ssr);
  return ssr ? "ssr" : "client";
}

describe("useSsr", () => {
  it("is false in a client-only render", () => {
    expect(renderHook(() => useSsr()).result.current).toBe(false);
  });

  it("is true during server rendering", () => {
    expect(renderToString(<Probe />)).toBe("ssr");
  });

  it("is true while hydrating, then false", async () => {
    /** Container holding the server-rendered markup. */
    const container = document.createElement("div");
    container.innerHTML = renderToString(<Probe />);
    renders = [];

    await act(async () => {
      hydrateRoot(container, <Probe />);
    });

    expect(renders[0]).toBe(true);
    expect(renders.at(-1)).toBe(false);
    expect(container.textContent).toBe("client");
  });
});
