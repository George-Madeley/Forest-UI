"use client";

import useSsr from "@forest/ui/hooks/useSsr";
import { ComponentType, lazy, ReactNode, Suspense } from "react";

/**
 * Options of {@link createClientGeoMap}.
 */
export interface CreateClientGeoMapOptions {
  /**
   * Shown on the server, while hydrating and while the map's module loads,
   * e.g. a `Skeleton` the size of the map.
   * @default null
   */
  fallback?: ReactNode;
}

/**
 * Wraps a component that renders a map so that it, and Leaflet with it, only
 * loads in the browser. Leaflet reads `window` as soon as it is imported, so
 * apps that render on the server (Next.js, React Router or Remix with SSR)
 * can't import a map directly. Works in any framework. With the Next.js app
 * router, call it in a client module (`"use client"`); server components can
 * then render the component it returns.
 *
 * Import it by its own path, `@forest/geomap/utils/createClientGeoMap`: the
 * library's barrels import Leaflet.
 *
 * @param load - Imports the module whose default export renders the map,
 * e.g. `() => import("./DeviceMap")`.
 * @param options - See {@link CreateClientGeoMapOptions}.
 * @param options.fallback - Shown until the map renders.
 * @returns A component that takes the same props as the loaded one.
 *
 * @example
 * ```tsx
 * const DeviceMap = createClientGeoMap(() => import("./DeviceMap"), {
 *   fallback: <Skeleton height={400} variant="rectangular" />,
 * });
 *
 * <DeviceMap devices={devices} />;
 * ```
 */
export default function createClientGeoMap<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
  { fallback = null }: CreateClientGeoMapOptions = {}
): ComponentType<P> {
  /** The map component, loaded when first rendered. */
  const LazyMap = lazy(load);

  /**
   * Renders the fallback on the server and while hydrating, then the map.
   *
   * @param props - The props of the loaded component.
   */
  function ClientGeoMap(props: P) {
    /** Whether this render is on the server or hydrating. */
    const ssr = useSsr();
    if (ssr) return fallback;
    return (
      <Suspense fallback={fallback}>
        <LazyMap {...props} />
      </Suspense>
    );
  }

  return ClientGeoMap;
}
