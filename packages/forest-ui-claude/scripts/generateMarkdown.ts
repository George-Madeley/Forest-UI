import { posix } from "path";

import type { LibraryApi } from "../../../web/scripts/generateApi.ts";
import type {
  ApiDoc,
  ApiMember,
  ApiSignature,
  ApiSymbol,
} from "../../../web/src/types/api.ts";

/**
 * A docs page converted to markdown.
 */
export interface MarkdownGuide {
  /**
   * Docs route of the page, e.g. `/docs/forest-ui/components/Account`.
   */
  route: string;
  /**
   * File relative to the `references` folder, e.g. `guides/components/Account.md`.
   */
  path: string;
  title: string;
  content: string;
}

/**
 * A generated markdown file, relative to a library's `references` folder.
 */
export interface MarkdownFile {
  path: string;
  content: string;
}

/**
 * Makes text safe for a single markdown table cell.
 */
function cell(text: string): string {
  return text.replaceAll("\n", " ").replaceAll("|", "\\|").trim();
}

/**
 * Wraps text as inline code, with a fence long enough for any backticks in it.
 */
function code(text: string): string {
  const flat = text.replaceAll("\n", " ");
  const longest = Math.max(
    0,
    ...(flat.match(/`+/g) ?? []).map((run) => run.length)
  );
  if (!longest) return `\`${flat}\``;
  const fence = "`".repeat(longest + 1);
  return `${fence} ${flat} ${fence}`;
}

/**
 * Returns the first sentence of a description, on one line, or `""` when it
 * has none.
 */
function summary(description: string): string {
  const flat = description
    .split(/\n\s*\n|\n\s*[-*] |:\s*\n/)[0]
    .replaceAll("\n", " ")
    .trim();
  if (!flat) return "";
  return flat.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? `${flat.replace(/:$/, "")}…`;
}

/**
 * Returns `: <first sentence>` of a markdown page's first paragraph after its
 * title, or nothing when it has none.
 */
function summaryOf(markdown: string): string {
  const paragraph = markdown
    .split(/\n\s*\n/)
    .find((block) => /^[A-Za-z`*_[]/.test(block.trim()));
  return paragraph ? `: ${summary(paragraph)}` : "";
}

function importLine({
  kind,
  importName,
  name,
  packageName,
  importPath,
}: ApiSymbol): string {
  const specifier = `${packageName}${importPath ? `/${importPath}` : ""}`;
  if (kind === "interface" || kind === "type")
    return `import type { ${name} } from "${specifier}";`;
  return importName === "default"
    ? `import ${name} from "${specifier}";`
    : `import { ${name} } from "${specifier}";`;
}

function membersTable(members: ApiMember[]): string[] {
  const rows = members.map((member) => {
    const name = `${member.name}${member.required ? "" : "?"}`;
    const description = [
      member.deprecated !== undefined
        ? `**Deprecated**${member.deprecated ? `: ${member.deprecated}` : "."}`
        : "",
      member.description,
    ]
      .filter(Boolean)
      .join(" ");
    return `| ${cell(code(name))} | ${cell(code(member.type))} | ${member.defaultValue ? cell(code(member.defaultValue)) : ""} | ${cell(description)} |`;
  });
  return [
    "| Name | Type | Default | Description |",
    "| --- | --- | --- | --- |",
    ...rows,
  ];
}

function signatureBlock(signature: ApiSignature): string[] {
  const lines = ["```ts", signature.text, "```"];
  if (signature.parameters.length)
    lines.push(
      "",
      "| Parameter | Type | Description |",
      "| --- | --- | --- |",
      ...signature.parameters.map(
        (parameter) =>
          `| ${cell(code(`${parameter.name}${parameter.required ? "" : "?"}`))} | ${cell(code(parameter.type))} | ${cell(parameter.description)} |`
      )
    );
  if (signature.returns.type !== "void" || signature.returns.description)
    lines.push(
      "",
      `Returns ${code(signature.returns.type)}${signature.returns.description ? `: ${signature.returns.description.replaceAll("\n", " ")}` : "."}`
    );
  return lines;
}

/**
 * Renders one symbol's section of its module page.
 */
function symbolSection(symbol: ApiSymbol, doc: ApiDoc): string[] {
  const lines = [`## ${symbol.name}`, "", `_${symbol.kind}_`, ""];
  lines.push("```ts", importLine(symbol), "```", "");
  if (doc.deprecated !== undefined)
    lines.push(
      `**Deprecated**${doc.deprecated ? `: ${doc.deprecated}` : "."}`,
      ""
    );
  if (doc.description) lines.push(doc.description, "");
  for (const signature of doc.signatures ?? [])
    lines.push(...signatureBlock(signature), "");
  if (doc.typeText && !doc.signatures?.length)
    lines.push("```ts", doc.typeText, "```", "");
  if (doc.extends?.length)
    lines.push(
      `Extends ${doc.extends.map((base) => code(base.text)).join(", ")}.`,
      ""
    );
  if (doc.members?.length) {
    lines.push(
      `### ${doc.membersOf ?? "Members"}`,
      "",
      ...membersTable(doc.members),
      ""
    );
  }
  if (doc.themeName)
    lines.push(
      `Theme key: ${code(doc.themeName)} (\`components.${doc.themeName}.defaultProps\`${doc.themeStyleOverrides ? " and `styleOverrides`" : ""} in the theme).`,
      ""
    );
  if (doc.cssClasses?.classes.length) {
    const { prefix, classes } = doc.cssClasses;
    lines.push(
      "### CSS classes",
      "",
      "| Class name | Rule name | Description |",
      "| --- | --- | --- |",
      ...classes.map(
        (cssClass) =>
          `| ${code(`.${prefix}-${cssClass.name}`)} | ${code(cssClass.name)} | ${cell(cssClass.description)} |`
      ),
      ""
    );
  }
  return lines;
}

/**
 * An entry of a category index.
 */
interface IndexEntry {
  name: string;
  /**
   * Target, relative to the `references` folder.
   */
  path: string;
  /**
   * Rest of the line, whose links are relative to the folder `base`.
   */
  text: string;
  base: string;
}

/**
 * Rewrites the relative markdown links in `text` from `fromDir` to `toDir`.
 */
function relink(text: string, fromDir: string, toDir: string): string {
  return text.replace(
    /\]\(([^)\s#:]+)(#[^)\s]*)?\)/g,
    (match, href: string, hash?: string) =>
      href.startsWith("/")
        ? match
        : `](${posix.relative(toDir, posix.join(fromDir, href))}${hash ?? ""})`
  );
}

/**
 * Groups entries by the folder under `api/` or `guides/` that holds them;
 * pages at the top of it go under `other`.
 */
function byCategory(entries: IndexEntry[]): Map<string, IndexEntry[]> {
  return Map.groupBy(
    entries,
    ({ path }) => path.split("/").slice(1, -1)[0] ?? "other"
  );
}

/**
 * Renders a library's API reference as markdown: one page per module, an
 * index naming every guide and module by category, and an index per category
 * with their summaries and exports, so Claude reads only the category it needs.
 *
 * @param packageName - Package the library is imported from, e.g. `@forest/ui`.
 * @param api - The library's documented exports.
 * @returns Files to write, relative to the library's `references` folder.
 */
export function generateMarkdown(
  packageName: string,
  api: LibraryApi,
  guides: MarkdownGuide[]
): MarkdownFile[] {
  const modules = Map.groupBy(api.symbols, (symbol) => symbol.module);
  const guidePaths = new Map(guides.map((guide) => [guide.route, guide.path]));
  const files: MarkdownFile[] = guides.map(({ path, content }) => ({
    path,
    content,
  }));
  const guideEntries: IndexEntry[] = guides.map((guide) => ({
    name: guide.title,
    path: guide.path,
    text: summaryOf(guide.content),
    base: posix.dirname(guide.path),
  }));
  const moduleEntries: IndexEntry[] = [];

  for (const [module, symbols] of modules) {
    const path = `api/${module}.md`;
    const main =
      symbols.find((symbol) => symbol.name === module.split("/").at(-1)) ??
      symbols.find((symbol) => !["interface", "type"].includes(symbol.kind)) ??
      symbols[0];
    const description = summary(api.docs[main.href]?.description ?? "");
    moduleEntries.push({
      name: module.split("/").at(-1) ?? module,
      path,
      text: `${description ? `: ${description}` : ""}\n  Exports: ${symbols.map((symbol) => symbol.name).join(", ")}.`,
      base: posix.dirname(path),
    });
    files.push({
      path,
      content: [
        `# ${module}`,
        "",
        ...[
          ...new Set(
            symbols.flatMap((symbol) =>
              symbol.guideHref ? (guidePaths.get(symbol.guideHref) ?? []) : []
            )
          ),
        ].map(
          (guide) =>
            `Guide: [${guide}](${posix.relative(posix.dirname(path), guide)})\n`
        ),
        ...symbols.flatMap((symbol) =>
          symbolSection(symbol, api.docs[symbol.href])
        ),
      ].join("\n"),
    });
  }

  const index = [
    `# ${packageName} reference`,
    "",
    "Guides explain how to use a part of the library, with examples. Module pages list each export's import path, props, signatures and CSS classes. Each category links to its own index, which summarises every guide or module in it. Read the index of the category you need, then the page. Paths are relative to this file.",
    "",
  ];
  for (const [heading, kind, entries] of [
    ["Guides", "guides", guideEntries],
    ["Modules", "api", moduleEntries],
  ] as const) {
    index.push(`## ${heading}`, "");
    for (const [category, items] of byCategory(entries)) {
      const indexPath = `index/${kind}/${category}.md`;
      const dir = posix.dirname(indexPath);
      index.push(
        `- [${category}](${indexPath}): ${items.map(({ name }) => name).join(", ")}.`
      );
      files.push({
        path: indexPath,
        content: [
          `# ${packageName} ${heading.toLowerCase()}: ${category}`,
          "",
          ...items.map(
            ({ name, path, text, base }) =>
              `- [${name}](${posix.relative(dir, path)})${relink(text, base, dir)}`
          ),
        ].join("\n"),
      });
    }
    index.push("");
  }

  files.push({ path: "index.md", content: index.join("\n") });
  return files;
}
