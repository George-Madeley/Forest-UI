import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import GeoMapProvider from "../../providers/GeoMapProvider";
import useGeoMap from "./useGeoMap";

/**
 * Wraps the hook in a provider that starts drawing polygons.
 *
 * @param props - The children.
 * @returns The children inside the provider.
 */
function Provider(props: PropsWithChildren) {
  return (
    <GeoMapProvider defaultDrawMode="polygon">{props.children}</GeoMapProvider>
  );
}

describe("useGeoMap", () => {
  it("returns the nearest provider's state", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useGeoMap(), { wrapper: Provider });

    expect(result.current).toMatchObject({ map: null, drawMode: "polygon" });
  });

  it("throws outside a provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useGeoMap())).toThrow(
      "useGeoMap must be used within a GeoMapProvider or GeoMap"
    );
  });
});
