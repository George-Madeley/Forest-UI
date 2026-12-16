import { existsSync, readFileSync } from "fs";
import { dirname, extname, join, posix } from "path";

/**
 * Where links to docs site routes point in the generated markdown.
 */
export interface MarkdownLinks {
  /**
   * Path of the file being written, relative to the `references` folder.
   */
  path: string;
  /**
   * Resolves a docs route (without hash) to a file relative to the
   * `references` folder, an absolute path or URL kept as it is, or `null` if
   * it has no markdown page.
   */
  resolve: (route: string) => string | null;
}

/**
 * Callout label of each `Alert` severity.
 */
const alertLabels: Record<string, string> = {
  error: "Important",
  info: "Note",
  success: "Tip",
  warning: "Warning",
};

/**
 * Extensions tried, in order, for an import path without one.
 */
const sourceExtensions = ["", ".tsx", ".ts", ".jsx", ".js"];

interface JsxElement {
  name: string;
  attributes: Record<string, string>;
  /**
   * Source between the opening and closing tags; empty when self-closing.
   */
  children: string;
  end: number;
}

/**
 * Finds the end of a JSX opening tag that starts at `start`, skipping `>`
 * inside quoted strings and `{}` expressions.
 *
 * @returns The index just past the tag's `>`.
 */
function openingTagEnd(source: string, start: number): number {
  let depth = 0;
  let quote = "";
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (char === quote) quote = "";
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "{") depth++;
    else if (char === "}") depth--;
    else if (char === ">" && depth === 0) return index + 1;
  }
  throw new Error(`Unclosed JSX tag at ${start}`);
}

/**
 * Parses the block-level JSX element starting at `start`.
 */
function parseElement(source: string, start: number): JsxElement {
  const tagEnd = openingTagEnd(source, start);
  const tag = source.slice(start, tagEnd);
  const name = /^<([A-Za-z][\w.]*)/.exec(tag)?.[1] ?? "";
  const attributes = Object.fromEntries(
    [...tag.matchAll(/([\w-]+)=(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/g)].map(
      ([, key, double, single, expression]) => [
        key,
        double ?? single ?? expression.trim(),
      ]
    )
  );
  if (tag.endsWith("/>"))
    return { name, attributes, children: "", end: tagEnd };

  const closing = `</${name}>`;
  const closingAt = source.indexOf(closing, tagEnd);
  if (closingAt < 0) throw new Error(`<${name}> is never closed`);
  return {
    name,
    attributes,
    children: source.slice(tagEnd, closingAt),
    end: closingAt + closing.length,
  };
}

/**
 * Removes the common leading indentation of a block of lines.
 */
function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indent = Math.min(
    ...lines
      .filter((line) => line.trim())
      .map((line) => /^ */.exec(line)![0].length)
  );
  return lines.map((line) => line.slice(indent)).join("\n");
}

/**
 * Removes headings left without content, e.g. when all of a section was
 * `SiteOnly`: those followed by a heading of the same or a higher level, or by
 * the end of the page.
 */
function dropEmptySections(markdown: string): string {
  const lines = markdown.split("\n");
  const level = (line: string) => /^(#{1,6}) /.exec(line)?.[1].length ?? 0;
  const inFence = (() => {
    let fenced = false;
    return lines.map((line) => {
      const wasFenced = fenced;
      if (/^(`{3,}|~{3,})/.test(line)) fenced = !fenced;
      return wasFenced || fenced;
    });
  })();
  const kept = lines.filter((line, index) => {
    const own = inFence[index] ? 0 : level(line);
    if (!own) return true;
    const next = lines.findIndex(
      (other, at) => at > index && other.trim() !== ""
    );
    return (
      next >= 0 &&
      (inFence[next] || !level(lines[next]) || level(lines[next]) > own)
    );
  });
  return kept.length === lines.length
    ? markdown
    : dropEmptySections(kept.join("\n"));
}

function fence(code: string, language: string): string {
  const longest = Math.max(
    2,
    ...(code.match(/^`{3,}/gm) ?? []).map((run) => run.length)
  );
  const marker = "`".repeat(longest + 1);
  return `${marker}${language}\n${code.trimEnd()}\n${marker}`;
}

/**
 * Converts a docs page's `content.mdx` into plain markdown for the plugin:
 * imports and exports are dropped, every component the docs use is replaced by
 * its markdown equivalent (examples become code blocks, alerts block quotes),
 * and links to docs pages point at the generated markdown files.
 *
 * Only Node built-ins are used, because consumers run this
 * without the repo's dependencies, so this is a line-based converter for the
 * MDX subset the docs pages use, not a full MDX parser.
 *
 * @param file - Absolute path of the `content.mdx` file.
 * @param links - How docs routes map to markdown files.
 * @returns The markdown.
 * @throws If the page uses a component without a markdown mapping, or JSX
 * inside a paragraph.
 */
export function mdxToMarkdown(file: string, links: MarkdownLinks): string {
  const source = readFileSync(file, "utf8");
  /**
   * Source files of the page's imports with a query, by imported name.
   */
  const queryImports = (query: string) => {
    const imports = new Map<string, string>();
    for (const [, name, path] of source.matchAll(
      new RegExp(
        `^import\\s+([A-Za-z_$][\\w$]*)\\s+from\\s+"([^"]+)\\?${query}";?$`,
        "gm"
      )
    )) {
      const base = join(dirname(file), path);
      const resolved = sourceExtensions
        .map((extension) => `${base}${extension}`)
        .find((candidate) => existsSync(candidate));
      if (!resolved) throw new Error(`${file}: can't resolve ${path}?${query}`);
      imports.set(name, resolved);
    }
    return imports;
  };
  const rawImports = queryImports("raw");
  // `?example` imports render the example with its source; here, just the source.
  const exampleImports = queryImports("example");
  const readRaw = (expression: string) => {
    const path = rawImports.get(expression);
    if (!path) throw new Error(`${file}: {${expression}} isn't a ?raw import`);
    return readFileSync(path, "utf8");
  };

  const convertElement = (element: JsxElement): string => {
    const { name, attributes, children } = element;
    switch (name) {
      case "CodePreview":
        return fence(readRaw(attributes.code), attributes.language ?? "tsx");
      case "CodeBlock": {
        const expression = /^\s*\{\s*([\w$]+)\s*\}\s*$/.exec(children)?.[1];
        return fence(
          expression ? readRaw(expression) : dedent(children),
          attributes.language ?? ""
        );
      }
      case "Alert": {
        const label = alertLabels[attributes.severity ?? "info"] ?? "Note";
        const heading = attributes.title
          ? `${label}: ${attributes.title}`
          : label;
        return [`**${heading}**`, "", ...dedent(children).split("\n")]
          .map((line) => (line ? `> ${line}` : ">"))
          .join("\n");
      }
      case "MuiEnhancedChip":
      case "DocsSeeMore":
      case "SiteOnly":
        return "";
      default: {
        const example = exampleImports.get(name);
        if (example)
          return fence(
            readFileSync(example, "utf8"),
            extname(example).slice(1)
          );
        throw new Error(
          `${file}: <${name}> has no markdown mapping in packages/forest-ui-claude/scripts/mdxToMarkdown.ts`
        );
      }
    }
  };

  const blocks: string[] = [];
  // Consecutive prose lines, flushed as one block so links that wrap onto the
  // next line are still rewritten.
  let prose: string[] = [];
  const flushProse = () => {
    // Inline code may wrap onto the next line, so check whole paragraphs.
    const inlineJsx = /<[A-Z][\w.]*[\s/>]/.exec(
      prose.join("").replace(/`[^`]*`/g, "")
    );
    if (inlineJsx)
      throw new Error(
        `${file}: inline JSX isn't supported in the plugin's markdown: ${inlineJsx[0]}`
      );
    blocks.push(
      prose
        .join("")
        .replace(
          /\[([^\]]+)\]\((\/docs\/[^)#\s]*)(#[^)\s]*)?\)/g,
          (_, text: string, route: string, hash = "") => {
            const target = links.resolve(route.replace(/\/$/, ""));
            if (!target) return text;
            return /^(\/|[a-z][a-z\d+.-]*:)/i.test(target)
              ? `[${text}](${target}${hash})`
              : `[${text}](${posix.relative(posix.dirname(links.path), target)})`;
          }
        )
    );
    prose = [];
  };
  let index = 0;
  let inFence = "";
  while (index < source.length) {
    const lineEnd = source.indexOf("\n", index);
    const end = lineEnd < 0 ? source.length : lineEnd + 1;
    const line = source.slice(index, end);

    const fenceMarker = /^(`{3,}|~{3,})/.exec(line)?.[1];
    if (
      !inFence &&
      (fenceMarker || /^(import|export)\s|^<[A-Z]|^\{\/\*/.test(line))
    )
      flushProse();
    if (inFence) {
      if (fenceMarker?.startsWith(inFence)) inFence = "";
      blocks.push(line);
      index = end;
    } else if (fenceMarker) {
      inFence = fenceMarker;
      blocks.push(line);
      index = end;
    } else if (/^(import|export)\s/.test(line)) {
      // Statements end at the first line ending in `;`.
      const statementEnd = /;\s*$/m.exec(source.slice(index));
      index = statementEnd
        ? index + statementEnd.index + statementEnd[0].length
        : source.length;
    } else if (/^<[A-Z]/.test(line)) {
      const element = parseElement(source, index);
      blocks.push(`${convertElement(element)}\n`);
      index = element.end;
    } else if (/^\{\/\*[\s\S]*?\*\/\}/.test(source.slice(index))) {
      index += /^\{\/\*[\s\S]*?\*\/\}/.exec(source.slice(index))![0].length;
    } else {
      prose.push(line);
      index = end;
    }
  }

  flushProse();
  return dropEmptySections(blocks.join(""))
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
