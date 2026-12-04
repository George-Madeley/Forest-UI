import { createTheme, Theme, ThemeProvider } from "@mui/material/styles";
import { render, RenderOptions } from "@testing-library/react";
import { PropsWithChildren, ReactElement, ReactNode, useEffect } from "react";

import GeoMap, { GeoMapProps } from "../../src/components/GeoMap";
import { GeoMapContextValue } from "../../src/contexts/geoMapContext";
import useGeoMap from "../../src/hooks/useGeoMap";

export * from "@testing-library/react";
export { default as userEvent } from "@testing-library/user-event";

/** Options for {@link renderWithProviders}. */
export interface RenderWithProvidersOptions extends Omit<
  RenderOptions,
  "wrapper"
> {
  /** Theme to render in; the default MUI theme otherwise. */
  theme?: Theme;
}

/**
 * Renders `ui` inside an MUI theme.
 *
 * @param ui - The element to render.
 * @param options - {@link RenderWithProvidersOptions}
 * @returns The Testing Library render result.
 */
export function renderWithProviders(
  ui: ReactElement,
  options: RenderWithProvidersOptions = {}
) {
  /** The theme, and the options passed through to `render`. */
  const { theme = createTheme(), ...renderOptions } = options;

  /**
   * Wraps the rendered tree in the theme.
   *
   * @param props - The children to wrap.
   * @returns The wrapped children.
   */
  function Wrapper(props: PropsWithChildren) {
    return <ThemeProvider theme={theme}>{props.children}</ThemeProvider>;
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

/** Options for {@link renderMap}. */
export interface RenderMapOptions extends RenderWithProvidersOptions {
  /** Props for the `GeoMap`, on top of a fixed centre and zoom. */
  mapProps?: Omit<GeoMapProps, "children">;
}

/**
 * Reports the map state after every render.
 *
 * @param props - The callback.
 * @param props.onRender - Receives the map state.
 * @returns Nothing.
 */
function MapProbe(props: { onRender: (context: GeoMapContextValue) => void }) {
  /** The map state. */
  const context = useGeoMap();
  /** The callback. */
  const { onRender } = props;
  useEffect(() => {
    onRender(context);
  });
  return null;
}

/**
 * Renders `ui` inside a `GeoMap` centred on London at zoom 10.
 *
 * @param ui - The map children.
 * @param options - {@link RenderMapOptions}
 * @returns The render result, `geoMap()` to read the map state, and
 * `rerenderMap()` to render new children in the same map.
 */
export function renderMap(ui: ReactNode, options: RenderMapOptions = {}) {
  /** The map props, and the options for {@link renderWithProviders}. */
  const { mapProps, ...renderOptions } = options;
  /** The latest map state. */
  let latest: GeoMapContextValue | null = null;

  /**
   * Builds the map with its children.
   *
   * @param children - The map children.
   * @returns The map.
   */
  const tree = (children: ReactNode) => (
    <GeoMap center={[51.5, -0.12]} zoom={10} {...mapProps}>
      <MapProbe onRender={(context) => (latest = context)} />
      {children}
    </GeoMap>
  );
  /** The rendered map. */
  const result = renderWithProviders(tree(ui), renderOptions);

  /**
   * Renders new children in the same map.
   *
   * @param children - The map children.
   */
  const rerenderMap = (children: ReactNode) => result.rerender(tree(children));

  /**
   * Reads the map state.
   *
   * @returns The latest context value.
   */
  const geoMap = () => {
    if (!latest) throw new Error("The map has not rendered");
    return latest;
  };

  return { ...result, geoMap, rerenderMap };
}
