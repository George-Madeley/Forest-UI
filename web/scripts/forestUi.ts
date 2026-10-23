import { existsSync, readdirSync, statSync } from "fs";
import { join, posix, relative, sep } from "path";
import ts from "typescript";

/**
 * Library paths (relative to `src`, without extension) documented by a docs
 * page in addition to the default `<category>/<Name>` match.
 */
const extraSources: Record<string, string[]> = {
  "/docs/lib/components/CoordinateField": [
    "components/CoordinateDdmField",
    "components/CoordinateDecimalField",
    "components/CoordinateDmsField",
    "utils/coordinates",
  ],
  "/docs/lib/components/DashboardLayout": [
    "components/DashboardItem",
    "components/DashboardList",
    "contexts/dashboardContext",
    "hooks/useDashboard",
  ],
  "/docs/lib/components/Icons": ["icons", "types/icon"],
  "/docs/lib/modules/app": [
    "providers/AppProvider",
    "providers/RouterProvider",
    "contexts/routerContext",
    "hooks/useRouter",
    "components/Link",
    "types/router",
  ],
  "/docs/lib/modules/blocker": [
    "providers/BlockerProvider",
    "contexts/blockerContext",
    "hooks/useBlocker",
  ],
  "/docs/lib/modules/dialogs": [
    "providers/DialogsProvider",
    "contexts/dialogsContext",
    "hooks/useDialogs",
    "components/Dialogs",
    "types/dialogs",
  ],
  "/docs/lib/modules/download": [
    "providers/DownloadProvider",
    "contexts/downloadContext",
    "hooks/useDownload",
  ],
  "/docs/lib/modules/noti": [
    "providers/NotiProvider",
    "contexts/notiContext",
    "hooks/useNoti",
    "components/NotiAlert",
    "components/NotiDrawer",
  ],
  "/docs/lib/styles/mesh": ["styles/getMesh"],
  "/docs/lib/utils/navigation": ["types/navigation"],
};

/**
 * Finds every `/docs/lib/<category>/<Name>` route that has a `page.tsx`.
 *
 * @param docsLibDir - Absolute path to `src/app/docs/lib`.
 * @returns Docs routes.
 */
function findDocsRoutes(docsLibDir: string): string[] {
  return readdirSync(docsLibDir)
    .filter((category) => statSync(join(docsLibDir, category)).isDirectory())
    .flatMap((category) =>
      readdirSync(join(docsLibDir, category))
        .filter((name) =>
          existsSync(join(docsLibDir, category, name, "page.tsx"))
        )
        .map((name) => `/docs/lib/${category}/${name}`)
    );
}

/**
 * Whether `source` (relative to `src`) is `prefix` itself or lives inside it.
 */
function matchesSource(source: string, prefix: string): boolean {
  if (!source.startsWith(prefix)) return false;
  const next = source[prefix.length];
  return next === "/" || next === ".";
}

/**
 * Builds a resolver from a library source path to the docs route that
 * documents it. The longest matching source prefix wins.
 *
 * @param routes - Docs routes.
 * @returns Resolver returning the docs route, or null if undocumented.
 */
function createRouteResolver(
  routes: string[]
): (source: string) => string | null {
  const prefixes = routes
    .flatMap((route) => [
      [route.replace("/docs/lib/", ""), route],
      ...(extraSources[route] ?? []).map((prefix) => [prefix, route]),
    ])
    .toSorted(([a], [b]) => b.length - a.length);

  return (source) =>
    prefixes.find(([prefix]) => matchesSource(source, prefix))?.[1] ?? null;
}

/**
 * Shared state for generators that analyse the `@forest/ui` source.
 */
export interface ForestUiContext {
  libSrcDir: string;
  program: ts.Program;
  checker: ts.TypeChecker;
  /**
   * Path of a file relative to the library `src` (posix separators), or null
   * if the file is not library source.
   */
  toSource: (fileName: string) => string | null;
  /**
   * Docs route documenting a library source path, or null if undocumented.
   */
  resolveRoute: (source: string) => string | null;
  /**
   * `extraSources` entries whose docs route or library source no longer
   * exists.
   */
  staleSources: string[];
}

/**
 * Creates a TypeScript program for `@forest/ui` and the docs route resolver.
 *
 * @param appRoot - Absolute web app root.
 * @param libSrcDir - Absolute path to the `@forest/ui` `src` directory.
 * @returns Generator context.
 */
export function createForestUiContext(
  appRoot: string,
  libSrcDir: string
): ForestUiContext {
  const libRoot = join(libSrcDir, "..");
  const config = ts.parseJsonConfigFileContent(
    ts.readConfigFile(join(libRoot, "tsconfig.app.json"), ts.sys.readFile)
      .config,
    ts.sys,
    libRoot
  );
  const program = ts.createProgram(config.fileNames, config.options);
  const toSource = (fileName: string) => {
    const source = relative(libSrcDir, fileName).split(sep).join(posix.sep);
    return source.startsWith("..") ? null : source;
  };
  const routes = findDocsRoutes(join(appRoot, "src", "app", "docs", "lib"));
  const sources = program
    .getSourceFiles()
    .flatMap((sourceFile) => toSource(sourceFile.fileName) ?? []);

  return {
    libSrcDir,
    program,
    checker: program.getTypeChecker(),
    toSource,
    resolveRoute: createRouteResolver(routes),
    staleSources: Object.entries(extraSources).flatMap(([route, prefixes]) =>
      routes.includes(route)
        ? prefixes
            .filter(
              (prefix) =>
                !sources.some((source) => matchesSource(source, prefix))
            )
            .map((prefix) => `${route}: "${prefix}" matches no source file`)
        : [`${route}: docs page no longer exists`]
    ),
  };
}

/**
 * A symbol exported by the library source file that declares it.
 */
export interface ForestUiExport {
  name: string;
  symbol: ts.Symbol;
  source: string;
}

/**
 * Lists symbols declared (not re-exported) by each library source file.
 *
 * @param context - Generator context.
 * @returns Library exports.
 */
export function collectExports(context: ForestUiContext): ForestUiExport[] {
  const { checker } = context;
  const exports: ForestUiExport[] = [];
  const seen = new Set<ts.Symbol>();

  for (const sourceFile of context.program.getSourceFiles()) {
    const source = context.toSource(sourceFile.fileName);
    if (
      !source ||
      sourceFile.isDeclarationFile ||
      /(^|\/)index\.tsx?$/.test(source) ||
      source === "overrides.ts"
    )
      continue;

    const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
    if (!moduleSymbol) continue;

    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const symbol =
        exported.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(exported)
          : exported;
      const declaration = symbol.declarations?.[0];
      // Skip re-exports; the symbol is listed from its declaring file.
      if (declaration?.getSourceFile() !== sourceFile || seen.has(symbol))
        continue;
      seen.add(symbol);

      const name =
        exported.name === "default"
          ? ts.getNameOfDeclaration(declaration)?.getText()
          : exported.name;
      if (name) exports.push({ name, symbol, source });
    }
  }

  return exports;
}

/**
 * Source layout path grouping a file's exports: the folder for files nested
 * in a category folder (`components/PlateButton/PlateButton.tsx` →
 * `components/PlateButton`), otherwise the file (`hooks/useToggle`). Icons
 * share one module as they are all alike.
 *
 * @param source - File path relative to the library `src`.
 * @returns Module path.
 */
export function getModule(source: string): string {
  if (source.startsWith("icons/")) return "icons";
  const parts = source.replace(/\.tsx?$/, "").split("/");
  return parts.slice(0, parts.length >= 3 ? 2 : parts.length).join("/");
}

/**
 * Finds the shortest public import for a symbol. Folder imports are only
 * possible where the package `exports` map them (components, modules, icons).
 *
 * @param entry - The library export.
 * @param context - Generator context.
 * @returns Import path relative to `@forest/ui` and the name to import.
 */
export function getImport(
  entry: ForestUiExport,
  context: ForestUiContext
): { importPath: string; importName: string } {
  const { checker } = context;
  const parts = entry.source.replace(/\.tsx?$/, "").split("/");
  const candidates = [
    ...(parts.length >= 3 && ["components", "modules"].includes(parts[0])
      ? [`${parts[0]}/${parts[1]}/index`]
      : []),
    ...(parts[0] === "icons" ? ["icons/index"] : []),
    parts.join("/"),
  ];

  for (const candidate of candidates) {
    const sourceFile = [".ts", ".tsx"]
      .map((extension) =>
        context.program.getSourceFile(
          join(context.libSrcDir, candidate + extension)
        )
      )
      .find(Boolean);
    const moduleSymbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
    if (!moduleSymbol) continue;

    const exported = checker
      .getExportsOfModule(moduleSymbol)
      .find(
        (symbol) =>
          (symbol.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(symbol)
            : symbol) === entry.symbol
      );
    if (exported)
      return {
        importPath: candidate.replace(/\/index$/, ""),
        importName: exported.name,
      };
  }

  return { importPath: parts.join("/"), importName: entry.name };
}
