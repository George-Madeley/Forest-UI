import { forestFormApiDocs } from "~/gen/api/forestFormApiDocs";
import { forestFormApiSymbols } from "~/gen/api/forestFormApiIndex";
import { forestGeoMapApiDocs } from "~/gen/api/forestGeoMapApiDocs";
import { forestGeoMapApiSymbols } from "~/gen/api/forestGeoMapApiIndex";
import { forestUiApiDocs } from "~/gen/api/forestUiApiDocs";
import { forestUiApiSymbols } from "~/gen/api/forestUiApiIndex";
import { ApiDoc, ApiHref, ApiKind, ApiSymbol } from "~/types/api";

/**
 * Libraries with a generated API reference.
 */
export type ApiLibraryId = "ui" | "geomap" | "form";

export interface ApiModule {
  /**
   * Source layout path, e.g. `components/PlateButton`.
   */
  path: string;
  title: string;
  href: ApiHref;
  /**
   * Exports in reading order: the export named after the module first, then
   * values before types.
   */
  symbols: ApiSymbol[];
}

export interface ApiCategory {
  /**
   * Top-level library folder, e.g. `components`.
   */
  path: string;
  title: string;
  href: ApiHref;
  modules: ApiModule[];
}

/**
 * Exports and API page root of each library.
 */
const apiLibraries: Record<
  ApiLibraryId,
  { base: string; symbols: ApiSymbol[] }
> = {
  ui: { base: "/docs/forest-ui/api", symbols: forestUiApiSymbols },
  geomap: { base: "/docs/forest-geomap/api", symbols: forestGeoMapApiSymbols },
  form: { base: "/docs/forest-form/api", symbols: forestFormApiSymbols },
};

/**
 * Every documented export of every library.
 */
export const allApiSymbols: ApiSymbol[] = Object.values(apiLibraries).flatMap(
  (library) => library.symbols
);

/**
 * Reference docs of every export, keyed by `ApiSymbol.href`.
 */
export const allApiDocs: Record<string, ApiDoc> = {
  ...forestUiApiDocs,
  ...forestGeoMapApiDocs,
  ...forestFormApiDocs,
};

const kindOrder: ApiKind[] = [
  "component",
  "hook",
  "function",
  "class",
  "context",
  "const",
  "interface",
  "type",
  "enum",
];

function toTitle(segment: string): string {
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

function createModule(
  base: string,
  path: string,
  symbols: ApiSymbol[]
): ApiModule {
  const title = path.split("/").at(-1) ?? path;
  return {
    path,
    title: path.includes("/") ? title : toTitle(title),
    href: `${base}/${path}` as ApiHref,
    symbols: symbols.toSorted(
      (a, b) =>
        Number(b.name === title) - Number(a.name === title) ||
        kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind) ||
        a.name.localeCompare(b.name)
    ),
  };
}

/**
 * A library's API grouped by source layout: category folder, then module.
 * A category whose only module is itself (e.g. `icons`) shares its page.
 *
 * @param library - The library.
 * @returns The library's API categories.
 */
function groupApi(library: ApiLibraryId): ApiCategory[] {
  const { base, symbols } = apiLibraries[library];
  return Object.entries(
    Object.groupBy(symbols, (symbol) => symbol.module.split("/")[0])
  ).map(([category, categorySymbols = []]) => ({
    path: category,
    title: toTitle(category),
    href: `${base}/${category}` as ApiHref,
    modules: Object.entries(
      Object.groupBy(categorySymbols, (symbol) => symbol.module)
    ).map(([module, moduleSymbols = []]) =>
      createModule(base, module, moduleSymbols)
    ),
  }));
}

/**
 * API categories of each library.
 */
export const apiCategories: Record<ApiLibraryId, ApiCategory[]> = {
  ui: groupApi("ui"),
  geomap: groupApi("geomap"),
  form: groupApi("form"),
};

/**
 * API modules of each library.
 */
export const apiModules: Record<ApiLibraryId, ApiModule[]> = {
  ui: apiCategories.ui.flatMap((category) => category.modules),
  geomap: apiCategories.geomap.flatMap((category) => category.modules),
  form: apiCategories.form.flatMap((category) => category.modules),
};

/**
 * API modules of every library.
 */
export const allApiModules: ApiModule[] = Object.values(apiModules).flat();

/**
 * Whether a category is a single module sharing its path, e.g. `icons`.
 */
export function isSingleModuleCategory(category: ApiCategory): boolean {
  return (
    category.modules.length === 1 && category.modules[0].path === category.path
  );
}
