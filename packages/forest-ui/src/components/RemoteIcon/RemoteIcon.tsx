"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import SvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";
import { forwardRef, ReactNode, SVGProps, useEffect, useState } from "react";

import { mergeClasses } from "../../utils/classes";
import remoteIconClasses, {
  RemoteIconClasses,
  RemoteIconClassKey,
  remoteIconName,
} from "./remoteIconClasses";

/**
 * A single `<path>` element read from a remote SVG. Only the drawing
 * attributes are kept so the SVG cannot inject behaviour or styling.
 */
export type RemoteIconPath = Pick<SVGProps<SVGPathElement>, "d" | "fillRule">;

/**
 * Stores the parsed paths of remote icons by URL so each icon is fetched only
 * once. A `Map<string, RemoteIconPath[] | null>` satisfies this interface.
 *
 * The cache must keep the same identity between renders (e.g. a module-level
 * constant, `useMemo` or `useRef`), otherwise the icon is fetched again on
 * every render.
 */
export interface RemoteIconCache {
  /**
   * Get the cached paths of an icon.
   * @param url - The URL of the icon.
   * @returns The paths, `null` if the SVG has no usable paths, or `undefined`
   * if the icon is not cached.
   */
  get(url: string): RemoteIconPath[] | null | undefined;
  /**
   * Store the paths of an icon.
   * @param url - The URL of the icon.
   * @param paths - The paths, or `null` if the SVG has no usable paths.
   */
  set(url: string, paths: RemoteIconPath[] | null): void;
}

/**
 * Props for the `RemoteIcon` component
 */
export interface RemoteIconProps extends Omit<SvgIconProps, "classes"> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<RemoteIconClasses>;
  /**
   * URL of an SVG file whose `<path>` elements make up the icon. The SVG should
   * use a `0 0 24 24` view box, like Material icons.
   */
  url: string;
  /**
   * Cache of fetched icons, shared between every `RemoteIcon` it is passed to.
   * When omitted, the icon is fetched each time the component mounts or `url`
   * changes.
   */
  cache?: RemoteIconCache;
  /**
   * Rendered when the icon could not be fetched or has no `<path>` elements.
   * @default null
   */
  fallback?: ReactNode;
  /**
   * Rendered while the icon is being fetched.
   * @default null
   */
  loading?: ReactNode;
}

/**
 * Remote icon root component
 */
const RemoteIconRoot = styled(SvgIcon, {
  name: remoteIconName,
  slot: "root" satisfies RemoteIconClassKey,
})(() => ({}));

/**
 * Fetch an SVG and extract its `<path>` elements.
 * @param url - The URL of the SVG.
 * @param signal - Aborts the request.
 * @returns The paths, or `null` if the SVG is invalid or has no paths.
 * @throws If the request fails or the response is not OK.
 */
async function fetchRemoteIcon(
  url: string,
  signal: AbortSignal
): Promise<RemoteIconPath[] | null> {
  /** The response to the SVG request. */
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);

  /** The parsed SVG document. */
  const doc = new DOMParser().parseFromString(
    await res.text(),
    "image/svg+xml"
  );
  if (doc.querySelector("parsererror")) return null;

  /** The paths that have a `d` attribute. */
  const paths = Array.from(doc.querySelectorAll("path"), (el) => ({
    d: el.getAttribute("d") ?? undefined,
    fillRule: (el.getAttribute("fill-rule") ??
      undefined) as RemoteIconPath["fillRule"],
  })).filter((path) => path.d);
  return paths.length ? paths : null;
}

/**
 * MUI icon that draws the `<path>` elements of an SVG fetched from a URL. Use
 * it for icons that are only known at runtime, such as icons served by
 * plugins, so they inherit the theme's icon color and sizing.
 */
const RemoteIcon = forwardRef<SVGSVGElement, RemoteIconProps>(
  function RemoteIcon(inProps, ref) {
    /** Props merged with theme default props, with their defaults applied. */
    const {
      url,
      cache,
      fallback = null,
      loading = null,
      className,
      classes: classesProp,
      ...svgProps
    } = useThemeProps({ props: inProps, name: remoteIconName });
    /** The utility classes, with the consumer's `classes` added. */
    const classes = mergeClasses(remoteIconClasses, classesProp);

    /** Paths fetched by this instance, tagged with the URL they belong to. */
    const [fetched, setFetched] = useState<{
      /** The URL the paths were fetched from. */
      url: string;
      /** The fetched paths, or `null` if fetching failed. */
      paths: RemoteIconPath[] | null;
    }>();

    /** Cached paths of `url`, `undefined` if not cached. */
    const cached = cache?.get(url);
    /** Paths to draw: `undefined` while loading, `null` on failure. */
    const paths =
      cached !== undefined
        ? cached
        : fetched?.url === url
          ? fetched.paths
          : undefined;

    useEffect(() => {
      if (cache?.get(url) !== undefined) return;

      /** Cancels the request when `url` or `cache` changes, or on unmount. */
      const controller = new AbortController();
      fetchRemoteIcon(url, controller.signal).then(
        (paths) => {
          cache?.set(url, paths);
          setFetched({ url, paths });
        },
        (err: unknown) => {
          if (controller.signal.aborted) return;
          console.error(err);
          // Not cached, so a transient failure is retried on the next mount.
          setFetched({ url, paths: null });
        }
      );
      return () => controller.abort();
    }, [url, cache]);

    if (paths === undefined) return loading;
    if (paths === null) return fallback;

    return (
      <RemoteIconRoot
        className={[classes.root, className].filter(Boolean).join(" ")}
        ref={ref}
        {...svgProps}
      >
        {paths.map((path, i) => (
          <path d={path.d} fillRule={path.fillRule} key={i} />
        ))}
      </RemoteIconRoot>
    );
  }
);

export default RemoteIcon;
