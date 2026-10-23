import { mkdirSync, writeFileSync } from "fs";
import { join, posix, sep } from "path";
import prettier from "prettier";
import ts from "typescript";

import { collectExports, ForestUiContext, ForestUiExport } from "./forestUi";
import { getSymbolKind } from "./generateSymbols";

/**
 * A single documented prop.
 */
interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  /**
   * TSDoc summary. Inline code and `{@link}` targets are wrapped in backticks.
   */
  description: string;
  /**
   * Deprecation message; an empty string when deprecated without one.
   */
  deprecated?: string;
}

/**
 * A type the props extend.
 */
interface ExtendsDoc {
  /**
   * Name of the base type, e.g. `ButtonProps` for `Omit<ButtonProps, "color">`.
   */
  name: string;
  /**
   * The heritage clause as written in source.
   */
  text: string;
  href?: string;
}

interface ComponentPropsDoc {
  propsType: string;
  extends: ExtendsDoc[];
  props: PropDoc[];
}

/**
 * Utility types that wrap a base props type without renaming it.
 */
const wrapperTypes = new Set([
  "Omit",
  "Pick",
  "Partial",
  "Required",
  "Readonly",
]);

/**
 * Flattens TSDoc display parts, rendering `{@link X}` as `` `X` ``.
 */
function partsToText(parts: ts.SymbolDisplayPart[]): string {
  let text = "";
  let link: string | null = null;

  for (const part of parts) {
    if (part.kind === "link") {
      if (link !== null) text += `\`${link.trim()}\``;
      link = link === null ? "" : null;
    } else if (link !== null) {
      // linkText (after `|` or a space) replaces linkName when present.
      link = part.kind === "linkText" ? part.text : link + part.text;
    } else text += part.text;
  }

  return text.trim();
}

/**
 * Normalises a written type onto one line.
 */
function formatType(text: string): string {
  return text
    .replace(/\s+/g, " ")
    .replace(/^\| /, "")
    .replace(/([<([{]) /g, "$1")
    .replace(/ ([>)\]}])/g, "$1");
}

/**
 * MUI API page for an `@mui/material` props type, e.g. `ButtonProps` →
 * `https://mui.com/material-ui/api/button/`.
 */
function getMuiHref(name: string, fileName: string): string | undefined {
  const path = fileName.split(sep).join(posix.sep);
  const folder = /\/@mui\/material\/(\w+)\//.exec(path)?.[1];
  if (!folder || name !== `${folder}Props`) return undefined;
  const kebab = folder.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  return `https://mui.com/material-ui/api/${kebab}/`;
}

/**
 * Describes a base type reference, unwrapping utility types to find the
 * named type it is built from.
 */
function describeBase(
  node: ts.TypeNode | ts.ExpressionWithTypeArguments,
  context: ForestUiContext,
  text = node.getText()
): ExtendsDoc | null {
  if (!ts.isTypeReferenceNode(node) && !ts.isExpressionWithTypeArguments(node))
    return null;
  const nameNode = ts.isTypeReferenceNode(node)
    ? node.typeName
    : node.expression;

  const name = nameNode.getText();
  const firstArgument = node.typeArguments?.[0];
  if (wrapperTypes.has(name) && firstArgument)
    return describeBase(firstArgument, context, text);

  let symbol = context.checker.getSymbolAtLocation(nameNode);
  if (symbol && symbol.flags & ts.SymbolFlags.Alias)
    symbol = context.checker.getAliasedSymbol(symbol);
  const fileName = symbol?.declarations?.[0]?.getSourceFile().fileName;
  const source = fileName && context.toSource(fileName);

  return {
    name,
    text: formatType(text),
    href:
      (source && context.resolveRoute(source)) ||
      (fileName && getMuiHref(name, fileName)) ||
      undefined,
  };
}

/**
 * Lists the types a props interface or type alias builds on.
 */
function getExtends(symbol: ts.Symbol, context: ForestUiContext): ExtendsDoc[] {
  return (symbol.declarations ?? [])
    .flatMap(
      (declaration): (ts.TypeNode | ts.ExpressionWithTypeArguments)[] => {
        if (ts.isInterfaceDeclaration(declaration))
          return (declaration.heritageClauses ?? []).flatMap(
            (clause) => clause.types
          );
        if (ts.isTypeAliasDeclaration(declaration))
          return ts.isIntersectionTypeNode(declaration.type)
            ? [...declaration.type.types]
            : [declaration.type];
        return [];
      }
    )
    .flatMap((node) => describeBase(node, context) ?? []);
}

/**
 * Whether a symbol is declared in library source (not an external package).
 */
function isLibSymbol(symbol: ts.Symbol, context: ForestUiContext): boolean {
  return (symbol.declarations ?? []).some(
    (declaration) => !!context.toSource(declaration.getSourceFile().fileName)
  );
}

/**
 * Finds a component's props type: the exported `<Name>Props` from the same
 * file, otherwise the declared type of its first parameter.
 */
function findPropsSymbol(
  component: ForestUiExport,
  exportsByName: Map<string, ForestUiExport>,
  context: ForestUiContext
): ts.Symbol | null {
  const named = exportsByName.get(`${component.name}Props`);
  if (named?.source === component.source) return named.symbol;

  const parameter = context.checker
    .getTypeOfSymbol(component.symbol)
    .getCallSignatures()[0]?.parameters[0]?.valueDeclaration;
  if (
    !parameter ||
    !ts.isParameter(parameter) ||
    !parameter.type ||
    !ts.isTypeReferenceNode(parameter.type)
  )
    return null;

  let symbol = context.checker.getSymbolAtLocation(parameter.type.typeName);
  if (symbol && symbol.flags & ts.SymbolFlags.Alias)
    symbol = context.checker.getAliasedSymbol(symbol);
  if (!symbol || !(symbol.flags & ts.SymbolFlags.Type)) return null;
  if (symbol.flags & ts.SymbolFlags.TypeParameter) return null;
  return isLibSymbol(symbol, context) ? symbol : null;
}

/**
 * Documents a single prop.
 *
 * @param symbol - The prop.
 * @param owner - The props type; its own props keep their type as written,
 * inherited ones show the type resolved against its type arguments.
 * @param context - Generator context.
 */
function describeProp(
  symbol: ts.Symbol,
  owner: ts.Symbol,
  context: ForestUiContext
): PropDoc {
  const { checker } = context;
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  const typeText =
    declaration &&
    ts.isPropertySignature(declaration) &&
    declaration.type &&
    owner.declarations?.includes(declaration.parent as ts.Declaration)
      ? declaration.type.getText()
      : checker.typeToString(
          checker.getTypeOfSymbol(symbol),
          undefined,
          ts.TypeFormatFlags.NoTruncation
        );
  const tags = symbol.getJsDocTags(checker);
  const tagText = (...names: string[]) => {
    const tag = tags.find((tag) => names.includes(tag.name));
    return tag && (ts.displayPartsToString(tag.text).trim() || "");
  };

  const required = !(symbol.flags & ts.SymbolFlags.Optional);
  const type = formatType(typeText);

  return {
    name: symbol.name,
    type: required ? type : type.replace(/ \| undefined$/, ""),
    required,
    defaultValue: tagText("default", "defaultValue") || undefined,
    description: partsToText(symbol.getDocumentationComment(checker)),
    deprecated: tagText("deprecated"),
  };
}

/**
 * Documents the props of every `@forest/ui` component.
 */
function collectProps(
  context: ForestUiContext
): Record<string, ComponentPropsDoc> {
  const exports = collectExports(context);
  const exportsByName = new Map(exports.map((entry) => [entry.name, entry]));
  const result: Record<string, ComponentPropsDoc> = {};

  for (const component of exports) {
    if (
      getSymbolKind(component.name, component.symbol, context.checker) !==
      "component"
    )
      continue;

    const propsSymbol = findPropsSymbol(component, exportsByName, context);
    if (!propsSymbol) continue;

    const props = context.checker
      .getPropertiesOfType(context.checker.getDeclaredTypeOfSymbol(propsSymbol))
      .filter((prop) => isLibSymbol(prop, context))
      .map((prop) => describeProp(prop, propsSymbol, context))
      .toSorted((a, b) => a.name.localeCompare(b.name));

    result[component.name] = {
      propsType: propsSymbol.name,
      extends: getExtends(propsSymbol, context),
      props,
    };
  }

  return result;
}

/**
 * Documents the props of every `@forest/ui` component from their TSDoc and
 * writes the result to src/gen/props/forestUiProps.ts.
 *
 * @param appRoot - Absolute web app root.
 * @param context - Generator context.
 */
export async function generateProps(
  appRoot: string,
  context: ForestUiContext
): Promise<void> {
  console.log("Documenting @forest/ui component props");

  const props = collectProps(context);

  const outDir = join(appRoot, "src", "gen", "props");
  mkdirSync(outDir, { recursive: true });

  const output = await prettier.format(
    `export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
  deprecated?: string;
}

export interface ExtendsDoc {
  name: string;
  text: string;
  href?: string;
}

export interface ComponentPropsDoc {
  propsType: string;
  extends: ExtendsDoc[];
  props: PropDoc[];
}

export const componentProps = ${JSON.stringify(props)} satisfies Record<string, ComponentPropsDoc>;
`,
    { parser: "typescript" }
  );
  writeFileSync(join(outDir, "forestUiProps.ts"), output, "utf-8");

  console.log(
    `✅ Documented props for ${Object.keys(props).length} @forest/ui components`
  );
}
