import type { GeoMapLayerKind } from "../../contexts/geoMapContext";

/**
 * A map layer given as a type and a URL, e.g. one a user configured.
 * `GeoMapLayers` shows it; `parseLayerUrl` reads the layer's parameters from
 * the URL.
 */
export interface GeoMapLayerSource {
  /**
   * The kind of layer the URL serves.
   */
  type: GeoMapLayerKind;
  /**
   * For `"raster"` and `"vector"`, the tile URL template or PMTiles archive.
   * For `"wms"`, the endpoint with a `layers` query parameter. For `"wmts"`,
   * the KVP endpoint or REST template with `layer` and `tilematrixset` query
   * parameters.
   */
  url: string;
  /**
   * Label shown in the layer control.
   * @default layerSourceTitle(source)
   */
  title?: string;
  /**
   * Attribution shown while the layer is visible.
   * @default osmAttribution for openstreetmap.org URLs
   */
  attribution?: string;
}

/**
 * OpenStreetMap's standard tiles, shown by `GeoMapLayers` when it has no
 * layers.
 */
export const osmLayerSource: GeoMapLayerSource = {
  type: "raster",
  url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
};

/**
 * OpenStreetMap's required attribution, for layers served from
 * openstreetmap.org.
 */
export const osmAttribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

/**
 * Why a layer URL can't be shown:
 * - `"required"`: the URL is empty.
 * - `"missingTileParams"`: a raster URL lacks `{z}`, `{x}` or `{y}`.
 * - `"missingWmsLayers"`: a WMS URL has no `layers` query parameter.
 * - `"missingWmtsParams"`: a WMTS URL lacks the `layer` or `tilematrixset`
 *   query parameter.
 * - `"unknownType"`: the type is not a `GeoMapLayerKind`.
 */
export type GeoMapLayerUrlProblem =
  | "required"
  | "missingTileParams"
  | "missingWmsLayers"
  | "missingWmtsParams"
  | "unknownType";

/**
 * English messages for each `GeoMapLayerUrlProblem`, for forms that check
 * layer URLs. Replace them to localise.
 */
export const defaultLayerUrlProblemMessages: Record<
  GeoMapLayerUrlProblem,
  string
> = {
  required: "Required",
  missingTileParams: "Must contain {z}, {x} and {y}",
  missingWmsLayers: "Must have a 'layers' query parameter",
  missingWmtsParams: "Must have 'layer' and 'tilematrixset' query parameters",
  unknownType: "Choose a type",
};

/**
 * English labels for each layer type, used by `layerSourceTitle`.
 */
export const defaultLayerTypeLabels: Record<GeoMapLayerKind, string> = {
  raster: "Raster",
  vector: "Vector",
  wms: "WMS",
  wmts: "WMTS",
};

/**
 * A raster tile layer read from a URL; spread it onto `GeoMapRasterLayer`.
 */
export interface ParsedGeoMapRasterLayer {
  /**
   * The kind of layer.
   */
  kind: "raster";
  /**
   * The tile URL template.
   */
  url: string;
  /**
   * Subdomains for `{s}`, if the URL uses it.
   */
  subdomains?: string;
}

/**
 * A vector tile layer read from a URL; spread it onto `GeoMapVectorLayer`.
 */
export interface ParsedGeoMapVectorLayer {
  /**
   * The kind of layer.
   */
  kind: "vector";
  /**
   * The tile URL template or PMTiles archive.
   */
  url: string;
}

/**
 * A WMS layer read from a URL; spread it onto `GeoMapWmsLayer`.
 */
export interface ParsedGeoMapWmsLayer {
  /**
   * The kind of layer.
   */
  kind: "wms";
  /**
   * The endpoint, without the parameters below or those of `GetMap`.
   */
  url: string;
  /**
   * Comma-separated WMS layer names.
   */
  layers: string;
  /**
   * Comma-separated WMS style names.
   */
  styles?: string;
  /**
   * Image format to request.
   */
  format?: string;
  /**
   * Whether to request transparent images.
   */
  transparent?: boolean;
  /**
   * WMS version.
   */
  version?: string;
}

/**
 * A WMTS layer read from a URL; spread it onto `GeoMapWmtsLayer`.
 */
export interface ParsedGeoMapWmtsLayer {
  /**
   * The kind of layer.
   */
  kind: "wmts";
  /**
   * The KVP endpoint or REST template, without the parameters below or those
   * of `GetTile`.
   */
  url: string;
  /**
   * Identifier of the WMTS layer.
   */
  layer: string;
  /**
   * Identifier of the tile matrix set.
   */
  tileMatrixSet: string;
  /**
   * Identifier of the style.
   */
  style?: string;
  /**
   * Image format to request.
   */
  format?: string;
  /**
   * `"REST"` when the URL contains `{TileMatrix}`, else `"KVP"`.
   */
  requestEncoding: "KVP" | "REST";
}

/**
 * A layer's parameters read from its URL, with the props of the matching
 * layer component.
 */
export type ParsedGeoMapLayer =
  | ParsedGeoMapRasterLayer
  | ParsedGeoMapVectorLayer
  | ParsedGeoMapWmsLayer
  | ParsedGeoMapWmtsLayer;

/** Query parameters the layer components add to their own requests. */
const requestParams = {
  wms: [
    "service",
    "request",
    "layers",
    "styles",
    "format",
    "transparent",
    "version",
    "crs",
    "srs",
    "bbox",
    "width",
    "height",
  ],
  wmts: [
    "service",
    "request",
    "version",
    "layer",
    "style",
    "format",
    "tilematrixset",
    "tilematrix",
    "tilerow",
    "tilecol",
  ],
};

/**
 * Returns `value` URL-decoded, or as it is if its encoding is invalid.
 * @param value - The encoded value.
 * @returns The decoded value.
 */
function decode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * Splits `url` into its base and query parameters. Not `URL`, which would
 * escape the `{...}` placeholders of templates.
 * @param url - The URL.
 * @returns The base, the decoded parameters keyed in lower case, and the raw
 * `key=value` pairs.
 */
function splitQuery(url: string) {
  /** The URL before and after the first `?`. */
  const [base, query = ""] = url.split(/\?(.*)/s, 2);
  /** Decoded parameters by lower-case key. */
  const params = new Map<string, string>();
  /** Raw pairs, in order. */
  const pairs = query.split("&").filter(Boolean);
  for (const pair of pairs) {
    /** The key and the value. */
    const [key, value = ""] = pair.split(/=(.*)/s, 2);
    params.set(key.toLowerCase(), decode(value));
  }
  return { base, params, pairs };
}

/**
 * Returns `base` with the query pairs whose keys are not in `drop`.
 * @param base - The URL without its query.
 * @param pairs - Raw `key=value` pairs.
 * @param drop - Lower-case keys to leave out.
 * @returns The URL.
 */
function withoutParams(base: string, pairs: string[], drop: string[]) {
  /** The pairs kept. */
  const kept = pairs.filter(
    (pair) => !drop.includes(pair.split("=")[0].toLowerCase())
  );
  return kept.length ? `${base}?${kept.join("&")}` : base;
}

/**
 * Checks that a layer URL has what its type needs, e.g. to validate a form.
 * Surrounding whitespace is ignored.
 * @param type - The kind of layer.
 * @param url - The layer URL.
 * @returns The problem, or `undefined` when the layer can be shown. Look its
 * message up in `defaultLayerUrlProblemMessages`.
 */
export function checkLayerUrl(
  type: GeoMapLayerKind,
  url: string
): GeoMapLayerUrlProblem | undefined {
  /** The URL without surrounding whitespace. */
  const trimmed = url.trim();
  if (trimmed === "") return "required";
  /** Decoded query parameters. */
  const { params } = splitQuery(trimmed);
  switch (type) {
    case "raster":
      return ["{z}", "{x}", "{y}"].every((p) => trimmed.includes(p))
        ? undefined
        : "missingTileParams";
    case "vector":
      return undefined;
    case "wms":
      return params.get("layers") ? undefined : "missingWmsLayers";
    case "wmts":
      return params.get("layer") && params.get("tilematrixset")
        ? undefined
        : "missingWmtsParams";
    default:
      return "unknownType";
  }
}

/**
 * Reads the parameters a layer component needs from a layer URL. Query
 * parameters the component sends itself are moved into props, or dropped
 * when it sets them per request (e.g. `bbox`); others stay in the URL.
 * @param type - The kind of layer.
 * @param url - The layer URL.
 * @returns The layer's props with its `kind`, or `undefined` when
 * `checkLayerUrl` finds a problem.
 */
export function parseLayerUrl(
  type: GeoMapLayerKind,
  url: string
): ParsedGeoMapLayer | undefined {
  if (checkLayerUrl(type, url)) return undefined;
  /** The URL without surrounding whitespace. */
  const trimmed = url.trim();
  /** The base, decoded parameters and raw pairs. */
  const { base, params, pairs } = splitQuery(trimmed);
  switch (type) {
    case "raster":
      return {
        kind: "raster",
        url: trimmed,
        subdomains: trimmed.includes("{s}") ? "abc" : undefined,
      };
    case "vector":
      return { kind: "vector", url: trimmed };
    case "wms": {
      /** The `transparent` parameter. */
      const transparent = params.get("transparent");
      return {
        kind: "wms",
        url: withoutParams(base, pairs, requestParams.wms),
        layers: params.get("layers") ?? "",
        styles: params.get("styles") || undefined,
        format: params.get("format") || undefined,
        transparent: transparent
          ? transparent.toLowerCase() === "true"
          : undefined,
        version: params.get("version") || undefined,
      };
    }
    case "wmts":
      return {
        kind: "wmts",
        url: withoutParams(base, pairs, requestParams.wmts),
        layer: params.get("layer") ?? "",
        tileMatrixSet: params.get("tilematrixset") ?? "",
        style: params.get("style") || undefined,
        format: params.get("format") || undefined,
        requestEncoding: base.includes("{TileMatrix}") ? "REST" : "KVP",
      };
  }
}

/**
 * Names a layer by its type and host, e.g. "Raster · tile.openstreetmap.org",
 * for the layer control. A leading `{s}.` is left out of the host.
 * @param source - The layer. Its `title` is ignored.
 * @param typeLabels - Labels for each type, e.g. translated. Defaults to
 * `defaultLayerTypeLabels`.
 * @returns The title; just the type label when the URL has no host.
 */
export function layerSourceTitle(
  source: GeoMapLayerSource,
  typeLabels: Record<GeoMapLayerKind, string> = defaultLayerTypeLabels
): string {
  /** The type's label. */
  const type = typeLabels[source.type] ?? "Map";
  /** The URL's host. */
  const host = /^[a-z][a-z0-9+.-]*:\/\/(?:\{s\}\.)?([^/?#]+)/i.exec(
    source.url.trim()
  )?.[1];
  return host ? `${type} · ${host}` : type;
}

/**
 * A short, stable hash of a layer's type and URL (FNV-1a, in base 36), for
 * layer names that follow the layer when others are added, removed or
 * reordered, so its tiles saved for offline use stay with it. The title and
 * attribution are not part of it, and nor is surrounding whitespace.
 * @param source - The layer.
 * @returns The hash.
 */
export function hashLayerSource(source: GeoMapLayerSource): string {
  /** The hashed text. */
  const text = `${source.type} ${source.url.trim()}`;
  /** The running hash. */
  let hash = 0x811c9dc5;
  for (const unit of text.split("")) {
    hash ^= unit.charCodeAt(0);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}
