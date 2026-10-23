import {
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "fs";
import { join, posix, relative, sep } from "path";
import prettier from "prettier";
import ts from "typescript";

/**
 * Kind of an exported `@forest/ui` symbol, used for tag based search.
 */
type SymbolKind =
  | "component"
  | "hook"
  | "function"
  | "class"
  | "const"
  | "context"
  | "interface"
  | "type"
  | "enum";

/**
 * An exported `@forest/ui` symbol and the docs page that documents it.
 */
interface ForestUiSymbol {
  name: string;
  kind: SymbolKind;
  href: string;
  source: string;
}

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
 * Classifies an exported symbol.
 *
 * @param name - Exported name of the symbol.
 * @param symbol - The exported symbol.
 * @param checker - Program type checker.
 * @returns Symbol kind.
 */
function getSymbolKind(
  name: string,
  symbol: ts.Symbol,
  checker: ts.TypeChecker
): SymbolKind {
  const { flags } = symbol;

  if (flags & ts.SymbolFlags.Class) return "class";
  if (flags & ts.SymbolFlags.Enum) return "enum";
  if (flags & (ts.SymbolFlags.Function | ts.SymbolFlags.Variable)) {
    const type = checker.getTypeOfSymbol(symbol);
    if (type.getProperty("Provider") && type.getProperty("Consumer"))
      return "context";
    if (!type.getCallSignatures().length) return "const";
    if (/^use[A-Z0-9]/.test(name)) return "hook";
    if (/^[A-Z]/.test(name)) return "component";
    return "function";
  }
  if (flags & ts.SymbolFlags.Interface) return "interface";
  return "type";
}

/**
 * Collects symbols declared (not re-exported) by each library source file.
 *
 * @param libSrcDir - Absolute path to the `@forest/ui` `src` directory.
 * @param resolveRoute - Source path to docs route resolver.
 * @returns Documented symbols and the names of undocumented ones.
 */
function collectSymbols(
  libSrcDir: string,
  resolveRoute: (source: string) => string | null
): { symbols: ForestUiSymbol[]; undocumented: string[] } {
  const libRoot = join(libSrcDir, "..");
  const configPath = join(libRoot, "tsconfig.app.json");
  const config = ts.parseJsonConfigFileContent(
    ts.readConfigFile(configPath, ts.sys.readFile).config,
    ts.sys,
    libRoot
  );
  const program = ts.createProgram(config.fileNames, config.options);
  const checker = program.getTypeChecker();

  const symbols: ForestUiSymbol[] = [];
  const undocumented: string[] = [];
  const seen = new Set<ts.Symbol>();

  for (const sourceFile of program.getSourceFiles()) {
    const source = relative(libSrcDir, sourceFile.fileName)
      .split(sep)
      .join(posix.sep);
    if (
      source.startsWith("..") ||
      sourceFile.isDeclarationFile ||
      /(^|\/)index\.tsx?$/.test(source) ||
      source === "overrides.ts"
    )
      continue;

    const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
    if (!moduleSymbol) continue;

    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const target =
        exported.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(exported)
          : exported;
      const declaration = target.declarations?.[0];
      // Skip re-exports; the symbol is indexed from its declaring file.
      if (declaration?.getSourceFile() !== sourceFile || seen.has(target))
        continue;
      seen.add(target);

      const name =
        exported.name === "default"
          ? ts.getNameOfDeclaration(declaration)?.getText()
          : exported.name;
      if (!name) continue;

      const href = resolveRoute(source);
      if (!href) {
        undocumented.push(`${source}#${name}`);
        continue;
      }

      symbols.push({
        name,
        kind: getSymbolKind(name, target, checker),
        href,
        source,
      });
    }
  }

  return {
    symbols: symbols.toSorted((a, b) => a.name.localeCompare(b.name)),
    undocumented,
  };
}

/**
 * Indexes every export of `@forest/ui` against the docs page that documents it
 * and writes the result to src/gen/search/forestUiSymbols.ts.
 *
 * @param appRoot - Absolute web app root.
 * @param libSrcDir - Absolute path to the `@forest/ui` `src` directory.
 */
export async function generateSymbols(
  appRoot: string,
  libSrcDir: string
): Promise<void> {
  console.log("Indexing @forest/ui symbols");

  const routes = findDocsRoutes(join(appRoot, "src", "app", "docs", "lib"));
  const { symbols, undocumented } = collectSymbols(
    libSrcDir,
    createRouteResolver(routes)
  );

  if (undocumented.length)
    console.warn(
      `⚠️  ${undocumented.length} @forest/ui exports have no docs page:\n  ${undocumented.join("\n  ")}`
    );

  const outDir = join(appRoot, "src", "gen", "search");
  mkdirSync(outDir, { recursive: true });

  const output = await prettier.format(
    `import type { Route } from "next";

export type ForestUiSymbolKind =
  | "component"
  | "hook"
  | "function"
  | "class"
  | "const"
  | "context"
  | "interface"
  | "type"
  | "enum";

export interface ForestUiSymbol {
  name: string;
  kind: ForestUiSymbolKind;
  href: Route;
  source: string;
}

export const forestUiSymbols: ForestUiSymbol[] = ${JSON.stringify(symbols)} as ForestUiSymbol[];
`,
    { parser: "typescript" }
  );
  writeFileSync(join(outDir, "forestUiSymbols.ts"), output, "utf-8");

  console.log(`✅ Indexed ${symbols.length} @forest/ui symbols`);
}
