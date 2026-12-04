import { PropsWithChildren, ReactElement } from "react";
import { vi } from "vitest";

import geoMapContext, {
  GeoMapContextValue,
} from "../../src/contexts/geoMapContext";

/**
 * Creates a map state whose functions are mocks, without a map, layers or
 * selection, and a wrapper that provides it.
 *
 * @param overrides - Fields to replace.
 * @returns The map state and the wrapper.
 */
export function mockGeoMapContext(
  overrides: Partial<GeoMapContextValue> = {}
): {
  value: GeoMapContextValue;
  wrapper: (props: PropsWithChildren) => ReactElement;
} {
  /** The map state. */
  const value = {
    map: null,
    setMap: vi.fn(),
    layers: [],
    registerLayer: vi.fn<GeoMapContextValue["registerLayer"]>(() => vi.fn()),
    baseLayer: null,
    setBaseLayer: vi.fn(),
    focus: null,
    setFocus: vi.fn(),
    drawMode: null,
    setDrawMode: vi.fn(),
    registerFeature: vi.fn<GeoMapContextValue["registerFeature"]>(() =>
      vi.fn()
    ),
    fitFeatures: vi.fn(() => false),
    selectedVertex: null,
    setSelectedVertex: vi.fn(),
    deleteSelectedVertex: vi.fn(),
    ...overrides,
  } satisfies GeoMapContextValue;

  /**
   * Provides the map state.
   *
   * @param props - The children.
   * @returns The children inside the context.
   */
  function wrapper(props: PropsWithChildren) {
    return (
      <geoMapContext.Provider value={value}>
        {props.children}
      </geoMapContext.Provider>
    );
  }

  return { value, wrapper };
}
