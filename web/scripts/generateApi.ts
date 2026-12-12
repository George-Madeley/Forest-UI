import { mkdirSync, writeFileSync } from "fs";
import { join, posix, sep } from "path";
import ts from "typescript";

import type {
  ApiCssClass,
  ApiDoc,
  ApiExtends,
  ApiKind,
  ApiMember,
  ApiSignature,
  ApiSymbol,
} from "../src/types/api";
import {
  collectExports,
  getImport,
  getModule,
  LibraryContext,
  LibraryExport,
} from "./library";

/**
 * Utility types that wrap a base type without renaming it.
 */
const wrapperTypes = new Set([
  "Omit",
  "Pick",
  "Partial",
  "Required",
  "Readonly",
]);

/**
 * Generator state shared while documenting symbols.
 */
interface ApiContext extends LibraryContext {
  /**
   * API page anchor of each library export.
   */
  hrefs: Map<ts.Symbol, string>;
  /**
   * Docs gaps found while documenting, keyed by a heading describing them.
   */
  warnings: Map<string, string[]>;
}

function warn(context: ApiContext, heading: string, item: string): void {
  context.warnings.set(heading, [
    ...(context.warnings.get(heading) ?? []),
    item,
  ]);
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
): ApiKind {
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

function typeToString(type: ts.Type, checker: ts.TypeChecker): string {
  return checker.typeToString(
    type,
    undefined,
    ts.TypeFormatFlags.NoTruncation |
      ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope
  );
}

/**
 * Text of the first matching JSDoc tag; an empty string for a bare tag.
 */
function getTagText(
  tags: ts.JSDocTagInfo[],
  ...names: string[]
): string | undefined {
  const tag = tags.find((tag) => names.includes(tag.name));
  return tag && partsToText(tag.text ?? []);
}

function resolveAlias(symbol: ts.Symbol, checker: ts.TypeChecker): ts.Symbol {
  return symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol;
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
  context: ApiContext,
  text = node.getText()
): ApiExtends | null {
  if (!ts.isTypeReferenceNode(node) && !ts.isExpressionWithTypeArguments(node))
    return null;
  const nameNode = ts.isTypeReferenceNode(node)
    ? node.typeName
    : node.expression;

  const name = nameNode.getText();
  const firstArgument = node.typeArguments?.[0];
  if (wrapperTypes.has(name) && firstArgument)
    return describeBase(firstArgument, context, text);

  const located = context.checker.getSymbolAtLocation(nameNode);
  const symbol = located && resolveAlias(located, context.checker);
  const fileName = symbol?.declarations?.[0]?.getSourceFile().fileName;

  return {
    name,
    text: formatType(text),
    href:
      (symbol && context.hrefs.get(symbol)) ||
      (fileName && getMuiHref(name, fileName)) ||
      undefined,
  };
}

/**
 * Lists the types an interface or type alias builds on.
 */
function getExtends(symbol: ts.Symbol, context: ApiContext): ApiExtends[] {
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
function isLibSymbol(symbol: ts.Symbol, context: LibraryContext): boolean {
  return (symbol.declarations ?? []).some(
    (declaration) => !!context.toSource(declaration.getSourceFile().fileName)
  );
}

/**
 * Documents a property.
 *
 * @param symbol - The property.
 * @param owner - The owning type; its own properties keep their type as
 * written, inherited ones show the type resolved against its type arguments.
 * @param context - Generator context.
 */
function describeMember(
  symbol: ts.Symbol,
  owner: ts.Symbol,
  context: LibraryContext
): ApiMember {
  const { checker } = context;
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  const typeText =
    declaration &&
    ts.isPropertySignature(declaration) &&
    declaration.type &&
    owner.declarations?.includes(declaration.parent as ts.Declaration)
      ? declaration.type.getText()
      : typeToString(checker.getTypeOfSymbol(symbol), checker);
  const tags = symbol.getJsDocTags(checker);
  const required = !(symbol.flags & ts.SymbolFlags.Optional);
  const type = formatType(typeText);

  return {
    name: symbol.name,
    type: required ? type : type.replace(/ \| undefined$/, ""),
    required,
    defaultValue: getTagText(tags, "default", "defaultValue") || undefined,
    description: partsToText(symbol.getDocumentationComment(checker)),
    deprecated: getTagText(tags, "deprecated"),
  };
}

/**
 * Documents the library-declared properties of a type, required ones first,
 * then by name.
 */
function getMembers(
  type: ts.Type,
  owner: ts.Symbol,
  context: LibraryContext
): ApiMember[] {
  return context.checker
    .getPropertiesOfType(type)
    .filter((property) => isLibSymbol(property, context))
    .filter(
      (property) =>
        !(
          ts.getCombinedModifierFlags(
            property.valueDeclaration ?? ({} as ts.Declaration)
          ) &
          (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)
        )
    )
    .map((property) => describeMember(property, owner, context))
    .toSorted(
      (a, b) =>
        Number(b.required) - Number(a.required) || a.name.localeCompare(b.name)
    );
}

/**
 * Documents a call or construct signature.
 */
function describeSignature(
  name: string,
  signature: ts.Signature,
  checker: ts.TypeChecker
): ApiSignature {
  const tags = signature.getJsDocTags();

  return {
    text: `${name}${checker.signatureToString(
      signature,
      undefined,
      ts.TypeFormatFlags.NoTruncation
    )}`,
    parameters: signature.parameters.map((parameter) => {
      const declaration = parameter.valueDeclaration;
      const isParameter = declaration && ts.isParameter(declaration);
      return {
        name: isParameter ? declaration.name.getText() : parameter.name,
        type: formatType(
          isParameter && declaration.type
            ? declaration.type.getText()
            : typeToString(checker.getTypeOfSymbol(parameter), checker)
        ),
        required: !(
          isParameter &&
          (declaration.questionToken ||
            declaration.initializer ||
            declaration.dotDotDotToken)
        ),
        description: partsToText(
          parameter.getDocumentationComment(checker)
        ).replace(/^-\s*/, ""),
      };
    }),
    returns: {
      type: typeToString(signature.getReturnType(), checker),
      description: getTagText(tags, "returns", "return") ?? "",
    },
  };
}

/**
 * Finds a component's props type: the exported `<Name>Props` from the same
 * module, otherwise the declared type of its first parameter.
 */
function findPropsSymbol(
  component: LibraryExport,
  moduleExports: LibraryExport[],
  context: ApiContext
): ts.Symbol | null {
  const named = moduleExports.find(
    (entry) => entry.name === `${component.name}Props`
  );
  if (named) return named.symbol;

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

  const located = context.checker.getSymbolAtLocation(parameter.type.typeName);
  const symbol = located && resolveAlias(located, context.checker);
  if (!symbol || !(symbol.flags & ts.SymbolFlags.Type)) return null;
  if (symbol.flags & ts.SymbolFlags.TypeParameter) {
    warn(
      context,
      `Props not found for components wrapped in forwardRef/memo (export \`<Name>Props\` from the same folder)`,
      `${component.source}#${component.name}`
    );
    return null;
  }
  return isLibSymbol(symbol, context) ? symbol : null;
}

/** Theme keys found per program, with whether each takes `styleOverrides`. */
const themeKeysCache = new WeakMap<ts.Program, Map<string, boolean>>();

/**
 * Reads the keys the library adds to MUI's `Components` theme type, from its
 * `declare module "@mui/material/styles"` augmentations.
 *
 * @returns Whether each key takes `styleOverrides`, by key.
 */
function getThemeKeys(context: LibraryContext): Map<string, boolean> {
  const cached = themeKeysCache.get(context.program);
  if (cached) return cached;
  const keys = new Map<string, boolean>();
  for (const file of context.program.getSourceFiles()) {
    if (context.toSource(file.fileName) === null) continue;
    for (const statement of file.statements) {
      if (
        !ts.isModuleDeclaration(statement) ||
        statement.name.text !== "@mui/material/styles" ||
        !statement.body ||
        !ts.isModuleBlock(statement.body)
      )
        continue;
      for (const declaration of statement.body.statements) {
        if (
          !ts.isInterfaceDeclaration(declaration) ||
          declaration.name.text !== "Components"
        )
          continue;
        for (const member of declaration.members) {
          if (!ts.isPropertySignature(member) || !ts.isIdentifier(member.name))
            continue;
          const type = member.type;
          keys.set(
            member.name.text,
            !!type &&
              ts.isTypeLiteralNode(type) &&
              type.members.some(
                (property) =>
                  !!property.name &&
                  ts.isIdentifier(property.name) &&
                  property.name.text === "styleOverrides"
              )
          );
        }
      }
    }
  }
  themeKeysCache.set(context.program, keys);
  return keys;
}

/**
 * Finds a component's theme name, the key of its `defaultProps` (and
 * `styleOverrides`, if it takes them) in the theme: the `<name>Name` constant
 * in the same module (matched case-insensitively), else `Atl<Name>` when the
 * library's theme augmentation declares it.
 */
function findThemeName(
  component: LibraryExport,
  moduleExports: LibraryExport[],
  context: LibraryContext
): { name: string; styleOverrides: boolean } | undefined {
  const keys = getThemeKeys(context);
  const nameType = moduleExports.find(
    (entry) =>
      entry.name.toLowerCase() === `${component.name}name`.toLowerCase()
  )?.symbol;
  const type = nameType && context.checker.getTypeOfSymbol(nameType);
  const name = type?.isStringLiteral() ? type.value : `Atl${component.name}`;
  const styleOverrides = keys.get(name);
  return styleOverrides === undefined ? undefined : { name, styleOverrides };
}

/**
 * Finds a component's CSS classes from the `<Name>Classes` interface and
 * `<name>Name` theme name in the same module (matched case-insensitively).
 */
function findCssClasses(
  component: LibraryExport,
  moduleExports: LibraryExport[],
  context: LibraryContext
): ApiDoc["cssClasses"] {
  const find = (suffix: string) =>
    moduleExports.find(
      (entry) =>
        entry.name.toLowerCase() === `${component.name}${suffix}`.toLowerCase()
    );
  const classes = find("Classes");
  const nameType = find("Name")?.symbol;
  const prefix = nameType && context.checker.getTypeOfSymbol(nameType);
  if (!classes || !prefix?.isStringLiteral()) return undefined;

  return {
    prefix: prefix.value,
    classes: context.checker
      .getPropertiesOfType(
        context.checker.getDeclaredTypeOfSymbol(classes.symbol)
      )
      .map(
        (property): ApiCssClass => ({
          name: property.name,
          description: partsToText(
            property.getDocumentationComment(context.checker)
          ),
        })
      ),
  };
}

/**
 * Documents a single export according to its kind.
 */
function describeSymbol(
  entry: LibraryExport,
  kind: ApiKind,
  moduleExports: LibraryExport[],
  context: ApiContext
): ApiDoc {
  const { checker } = context;
  const { symbol, name } = entry;
  const tags = symbol.getJsDocTags(checker);
  const doc: ApiDoc = {
    description: partsToText(symbol.getDocumentationComment(checker)),
    deprecated: getTagText(tags, "deprecated"),
  };
  const declaration = symbol.declarations?.[0];

  switch (kind) {
    case "component": {
      const props = findPropsSymbol(entry, moduleExports, context);
      if (props) {
        doc.membersOf = props.name;
        doc.members = getMembers(
          checker.getDeclaredTypeOfSymbol(props),
          props,
          context
        );
        doc.extends = getExtends(props, context);
      }
      doc.cssClasses = findCssClasses(entry, moduleExports, context);
      const theme = findThemeName(entry, moduleExports, context);
      doc.themeName = theme?.name;
      doc.themeStyleOverrides = theme?.styleOverrides;
      break;
    }
    case "hook":
    case "function":
      doc.signatures = checker
        .getTypeOfSymbol(symbol)
        .getCallSignatures()
        .map((signature) => describeSignature(name, signature, checker));
      break;
    case "class":
      doc.signatures = checker
        .getTypeOfSymbol(symbol)
        .getConstructSignatures()
        .map((signature) =>
          describeSignature(`new ${name}`, signature, checker)
        );
      doc.membersOf = name;
      doc.members = getMembers(
        checker.getDeclaredTypeOfSymbol(symbol),
        symbol,
        context
      );
      break;
    case "interface":
      doc.membersOf = name;
      doc.members = getMembers(
        checker.getDeclaredTypeOfSymbol(symbol),
        symbol,
        context
      );
      doc.extends = getExtends(symbol, context);
      break;
    case "type": {
      const type = checker.getDeclaredTypeOfSymbol(symbol);
      if (declaration && ts.isTypeAliasDeclaration(declaration))
        doc.typeText = formatType(declaration.type.getText());
      if (!type.isUnion()) {
        doc.membersOf = name;
        doc.members = getMembers(type, symbol, context);
      }
      doc.extends = getExtends(symbol, context);
      break;
    }
    case "const":
    case "context":
    case "enum":
      doc.typeText = formatType(
        declaration && ts.isVariableDeclaration(declaration) && declaration.type
          ? declaration.type.getText()
          : typeToString(checker.getTypeOfSymbol(symbol), checker)
      );
      break;
  }

  if (!doc.extends?.length) delete doc.extends;
  if (!doc.members?.length && !doc.extends) {
    delete doc.members;
    delete doc.membersOf;
  }
  return doc;
}

/**
 * Writes a generated module, formatted with prettier.
 */
async function writeGenerated(path: string, source: string): Promise<void> {
  // Imported here so generatePluginDocs, which consumers run without the
  // repo's dependencies, doesn't need prettier.
  const { default: prettier } = await import("prettier");
  writeFileSync(
    path,
    await prettier.format(source, { parser: "typescript" }),
    "utf-8"
  );
}

/**
 * A library's documented exports.
 *
 * @public Used by the forest-ui-claude plugin's generator.
 */
export interface LibraryApi {
  /**
   * Exported symbols, sorted by module then name.
   */
  symbols: ApiSymbol[];
  /**
   * Reference docs of each symbol, keyed by its `href`.
   */
  docs: Record<string, ApiDoc>;
  /**
   * Docs gaps found while documenting, keyed by a heading describing them.
   */
  warnings: Map<string, string[]>;
}

/**
 * Documents every export of a library.
 *
 * @param context - Generator context.
 * @returns The documented exports.
 * @public Used by the forest-ui-claude plugin's generator.
 */
export function documentLibrary(context: LibraryContext): LibraryApi {
  const { packageName, docsRoute } = context.library;
  const exports = collectExports(context);
  const apiContext: ApiContext = {
    ...context,
    hrefs: new Map(
      exports.map((entry) => [
        entry.symbol,
        `${docsRoute}/api/${getModule(entry.source)}#${entry.name}`,
      ])
    ),
    warnings: new Map(
      context.staleSources.length
        ? [
            [
              `Stale ${packageName} \`extraSources\` entries in scripts/libraries.ts`,
              context.staleSources,
            ],
          ]
        : []
    ),
  };

  const symbols: ApiSymbol[] = [];
  const docs: Record<string, ApiDoc> = {};

  for (const entry of exports) {
    const module = getModule(entry.source);
    const href = apiContext.hrefs.get(entry.symbol) as ApiSymbol["href"];
    const kind = getSymbolKind(entry.name, entry.symbol, context.checker);
    const guideHref = context.resolveRoute(entry.source) ?? undefined;
    if (!guideHref)
      warn(
        apiContext,
        `${packageName} exports without a guide page (add one, or map it in \`extraSources\`)`,
        `${entry.source}#${entry.name}`
      );

    if (docs[href]) {
      warn(
        apiContext,
        "Duplicate exports in one module (only the first is documented)",
        `${entry.source}#${entry.name}`
      );
      continue;
    }

    symbols.push({
      name: entry.name,
      kind,
      module,
      href,
      guideHref: guideHref as ApiSymbol["guideHref"],
      source: entry.source,
      packageName,
      ...getImport(entry, context),
    });
    docs[href] = describeSymbol(
      entry,
      kind,
      exports.filter((other) => getModule(other.source) === module),
      apiContext
    );
  }

  return {
    symbols: symbols.toSorted(
      (a, b) => a.module.localeCompare(b.module) || a.name.localeCompare(b.name)
    ),
    docs,
    warnings: apiContext.warnings,
  };
}

/**
 * Documents every export of a library and writes, for a library with id `x`:
 * - src/gen/api/xApiIndex.ts: symbols and their pages (search, nav)
 * - src/gen/api/xApiDocs.ts: reference docs rendered by the API pages
 *
 * @param appRoot - Absolute web app root.
 * @param context - Generator context.
 */
export async function generateApi(
  appRoot: string,
  context: LibraryContext
): Promise<void> {
  const { id, packageName } = context.library;
  console.log(`Documenting ${packageName} API`);

  const { symbols, docs, warnings } = documentLibrary(context);

  const outDir = join(appRoot, "src", "gen", "api");
  mkdirSync(outDir, { recursive: true });

  await writeGenerated(
    join(outDir, `${id}ApiIndex.ts`),
    `import type { ApiSymbol } from "~/types/api";

export const ${id}ApiSymbols = ${JSON.stringify(symbols)} as ApiSymbol[];
`
  );
  await writeGenerated(
    join(outDir, `${id}ApiDocs.ts`),
    `import type { ApiDoc } from "~/types/api";

export const ${id}ApiDocs: Record<string, ApiDoc> = ${JSON.stringify(docs)};
`
  );

  for (const [heading, items] of warnings)
    console.warn(`⚠️  ${heading}:\n  ${items.join("\n  ")}`);
  console.log(`✅ Documented ${symbols.length} ${packageName} exports`);
}
