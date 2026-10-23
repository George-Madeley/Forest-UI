import { forestUiApiSymbols } from "~/gen/api/forestUiApiIndex";
import { ApiHref, ApiKind, ApiSymbol } from "~/types/api";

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

function createModule(path: string, symbols: ApiSymbol[]): ApiModule {
  const title = path.split("/").at(-1) ?? path;
  return {
    path,
    title: path.includes("/") ? title : toTitle(title),
    href: `/docs/api/${path}`,
    symbols: symbols.toSorted(
      (a, b) =>
        Number(b.name === title) - Number(a.name === title) ||
        kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind) ||
        a.name.localeCompare(b.name)
    ),
  };
}

/**
 * The `@forest/ui` API grouped by source layout: category folder, then module.
 * A category whose only module is itself (e.g. `icons`) shares its page.
 */
export const apiCategories: ApiCategory[] = Object.entries(
  Object.groupBy(forestUiApiSymbols, (symbol) => symbol.module.split("/")[0])
).map(([category, categorySymbols = []]) => ({
  path: category,
  title: toTitle(category),
  href: `/docs/api/${category}`,
  modules: Object.entries(
    Object.groupBy(categorySymbols, (symbol) => symbol.module)
  ).map(([module, symbols = []]) => createModule(module, symbols)),
}));

export const apiModules: ApiModule[] = apiCategories.flatMap(
  (category) => category.modules
);

/**
 * Whether a category is a single module sharing its path, e.g. `icons`.
 */
export function isSingleModuleCategory(category: ApiCategory): boolean {
  return (
    category.modules.length === 1 && category.modules[0].path === category.path
  );
}
