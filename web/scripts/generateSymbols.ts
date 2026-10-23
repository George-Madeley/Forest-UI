import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import prettier from "prettier";
import ts from "typescript";

import { collectExports, ForestUiContext } from "./forestUi";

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
 * Classifies an exported symbol.
 *
 * @param name - Exported name of the symbol.
 * @param symbol - The exported symbol.
 * @param checker - Program type checker.
 * @returns Symbol kind.
 */
export function getSymbolKind(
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
 * Pairs each library export with its kind and docs page.
 *
 * @param context - Generator context.
 * @returns Documented symbols and the names of undocumented ones.
 */
function collectSymbols(context: ForestUiContext): {
  symbols: ForestUiSymbol[];
  undocumented: string[];
} {
  const symbols: ForestUiSymbol[] = [];
  const undocumented: string[] = [];

  for (const { name, symbol, source } of collectExports(context)) {
    const href = context.resolveRoute(source);
    if (!href) {
      undocumented.push(`${source}#${name}`);
      continue;
    }
    symbols.push({
      name,
      kind: getSymbolKind(name, symbol, context.checker),
      href,
      source,
    });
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
 * @param context - Generator context.
 */
export async function generateSymbols(
  appRoot: string,
  context: ForestUiContext
): Promise<void> {
  console.log("Indexing @forest/ui symbols");

  const { symbols, undocumented } = collectSymbols(context);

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
