import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { join, posix, relative, sep } from "path";
import ts from "typescript";

import { DocsLibraryConfig } from "./libraries";

/**
 * Finds every `<docsRoute>/<name>` and `<docsRoute>/<category>/<Name>` route
 * that has a `page.tsx`.
 *
 * @param docsDir - Absolute path to the library's docs folder.
 * @param docsRoute - Route of that folder, e.g. `/docs/forest-ui`.
 * @returns Docs routes.
 */
export function findDocsRoutes(docsDir: string, docsRoute: string): string[] {
  return readdirSync(docsDir)
    .filter((category) => statSync(join(docsDir, category)).isDirectory())
    .flatMap((category) => [
      ...(existsSync(join(docsDir, category, "page.tsx"))
        ? [`${docsRoute}/${category}`]
        : []),
      ...readdirSync(join(docsDir, category))
        .filter((name) => existsSync(join(docsDir, category, name, "page.tsx")))
        .map((name) => `${docsRoute}/${category}/${name}`),
    ]);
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
 * @param library - The documented library.
 * @returns Resolver returning the docs route, or null if undocumented.
 */
export function createRouteResolver(
  routes: string[],
  library: DocsLibraryConfig
): (source: string) => string | null {
  const prefixes = routes
    .flatMap((route) => {
      const path = route.replace(`${library.docsRoute}/`, "");
      return [
        // Only `<category>/<Name>` routes match by name; a bare `<name>` route
        // such as a category index needs an `extraSources` entry.
        ...(path.includes("/") ? [[path, route]] : []),
        ...(library.extraSources[route] ?? []).map((prefix) => [prefix, route]),
      ];
    })
    .toSorted(([a], [b]) => b.length - a.length);

  return (source) =>
    prefixes.find(([prefix]) => matchesSource(source, prefix))?.[1] ?? null;
}

/**
 * Shared state for generators that analyse a library's source.
 */
export interface LibraryContext {
  library: DocsLibraryConfig;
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
  /**
   * Categories whose `./<category>/*` export resolves to a folder's index, so
   * `<category>/<Name>` is a public import.
   */
  folderCategories: string[];
}

/**
 * Finds the categories whose package export maps each `./<category>/` path to
 * that folder's index.
 *
 * @param libRoot - Absolute path to the library package.
 * @returns Category names, e.g. `components`.
 */
function findFolderCategories(libRoot: string): string[] {
  const { exports = {} } = JSON.parse(
    readFileSync(join(libRoot, "package.json"), "utf-8")
  ) as {
    exports?: Record<string, { import?: string | { default?: string } }>;
  };
  return Object.entries(exports).flatMap(([key, target]) => {
    const category = /^\.\/([^/*]+)\/\*$/.exec(key)?.[1];
    /** The ESM file the export maps to, with or without its own types. */
    const file =
      typeof target.import === "string"
        ? target.import
        : target.import?.default;
    return category && file?.endsWith(`/${category}/*/index.mjs`)
      ? [category]
      : [];
  });
}

/**
 * Creates a TypeScript program for a library and its docs route resolver.
 *
 * @param appRoot - Absolute web app root.
 * @param library - The library to document.
 * @returns Generator context.
 */
export function createLibraryContext(
  appRoot: string,
  library: DocsLibraryConfig
): LibraryContext {
  const libSrcDir = library.srcDir;
  const libRoot = join(libSrcDir, "..");
  const config = ts.parseJsonConfigFileContent(
    ts.readConfigFile(join(libRoot, "tsconfig.app.json"), ts.sys.readFile)
      .config,
    ts.sys,
    libRoot
  );
  const program = ts.createProgram(
    config.fileNames.filter(
      (fileName) =>
        !/\.test\.[jt]sx?$/.test(fileName) &&
        !relative(libRoot, fileName).startsWith(`tests${sep}`)
    ),
    config.options
  );
  const toSource = (fileName: string) => {
    const source = relative(libSrcDir, fileName).split(sep).join(posix.sep);
    return source.startsWith("..") ? null : source;
  };
  const routes = findDocsRoutes(
    join(
      appRoot,
      "src",
      "app",
      ...library.docsRoute.split("/").filter(Boolean)
    ),
    library.docsRoute
  );
  const sources = program
    .getSourceFiles()
    .flatMap((sourceFile) => toSource(sourceFile.fileName) ?? []);

  return {
    library,
    libSrcDir,
    program,
    checker: program.getTypeChecker(),
    toSource,
    resolveRoute: createRouteResolver(routes, library),
    folderCategories: findFolderCategories(libRoot),
    staleSources: Object.entries(library.extraSources).flatMap(
      ([route, prefixes]) =>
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
export interface LibraryExport {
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
export function collectExports(context: LibraryContext): LibraryExport[] {
  const { checker } = context;
  const exports: LibraryExport[] = [];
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
 * possible where the package `exports` map them (see `folderCategories`, and
 * icons).
 *
 * @param entry - The library export.
 * @param context - Generator context.
 * @returns Import path relative to the package and the name to import.
 */
export function getImport(
  entry: LibraryExport,
  context: LibraryContext
): { importPath: string; importName: string } {
  const { checker } = context;
  const parts = entry.source.replace(/\.tsx?$/, "").split("/");
  const candidates = [
    // Shallowest first, e.g. providers/AppProvider before
    // providers/AppProvider/NextAppProvider.
    ...(context.folderCategories.includes(parts[0])
      ? parts.slice(2).map((_, i) => `${parts.slice(0, i + 2).join("/")}/index`)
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
