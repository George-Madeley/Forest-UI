import type { Route } from "next";

import type { ForestUiSymbolKind } from "~/gen/search/forestUiSymbols";

export type DocsSearchKind = "page" | ForestUiSymbolKind;

export interface DocsSearchOption {
  title: string;
  href: Route;
  kind: DocsSearchKind;
  /**
   * Section of a page, or the title of the page documenting a symbol.
   */
  context: string;
}

/**
 * Display order of kinds when results otherwise rank equally.
 */
const kindOrder: DocsSearchKind[] = [
  "page",
  "component",
  "hook",
  "function",
  "class",
  "const",
  "context",
  "interface",
  "type",
  "enum",
];

/**
 * Tags accepted in a query (`tag:text`) and the kinds each one filters to.
 */
export const docsSearchTags: Record<string, DocsSearchKind[]> = {
  page: ["page"],
  component: ["component"],
  hook: ["hook"],
  function: ["function"],
  fn: ["function"],
  class: ["class"],
  const: ["const"],
  context: ["context"],
  interface: ["interface"],
  type: ["type", "interface", "enum"],
  enum: ["enum"],
};

function isDocsSearchTag(tag: string): boolean {
  const lower = tag.toLowerCase();
  return lower in docsSearchTags || lower.replace(/s$/, "") in docsSearchTags;
}

/**
 * Splits a query into consecutive segments, flagging recognised `tag:`
 * prefixes. Joining every segment's text reproduces the query exactly.
 *
 * @param query - Raw search input.
 * @returns Query segments.
 */
export function tokenizeDocsQuery(
  query: string
): { text: string; isTag: boolean }[] {
  return query.split(/(\s+)/).flatMap((token) => {
    const match = /^(\w+:)(.*)$/.exec(token);
    if (!match || !isDocsSearchTag(match[1].slice(0, -1)))
      return token ? [{ text: token, isTag: false }] : [];
    return [
      { text: match[1], isTag: true },
      ...(match[2] ? [{ text: match[2], isTag: false }] : []),
    ];
  });
}

interface ParsedQuery {
  kinds: Set<DocsSearchKind> | null;
  text: string;
}

/**
 * Splits a query into tag filters and free text. Tags may be repeated to
 * widen the filter, e.g. `hook: fn: debounce`. Unknown tags are free text.
 *
 * @param query - Raw search input.
 * @returns Kinds to filter to (null for all) and the remaining text.
 */
function parseDocsQuery(query: string): ParsedQuery {
  let kinds: Set<DocsSearchKind> | null = null;
  const text: string[] = [];

  for (const token of query.trim().split(/\s+/)) {
    const match = /^(\w+):(.*)$/.exec(token);
    if (match && isDocsSearchTag(match[1])) {
      const tag = match[1].toLowerCase();
      const tagKinds =
        docsSearchTags[tag] ?? docsSearchTags[tag.replace(/s$/, "")];
      kinds = new Set([...(kinds ?? []), ...tagKinds]);
      if (match[2]) text.push(match[2]);
    } else if (token) text.push(token);
  }

  return { kinds, text: text.join(" ").toLowerCase() };
}

/**
 * Ranks how well `title` matches `text`; lower is better.
 *
 * @returns 0 exact, 1 prefix, 2 word/camelCase prefix, 3 substring,
 * 4 in-order characters (e.g. `ulst` → `useLocalStorage`), or null.
 */
function scoreMatch(title: string, text: string): number | null {
  const lower = title.toLowerCase();
  if (lower === text) return 0;
  if (lower.startsWith(text)) return 1;

  const index = lower.indexOf(text);
  if (index > 0) {
    const isWordStart =
      /[^a-z0-9]/i.test(title[index - 1]) ||
      (/[A-Z]/.test(title[index]) && /[a-z0-9]/.test(title[index - 1]));
    return isWordStart ? 2 : 3;
  }

  const chars = text.replace(/\s/g, "");
  let position = 0;
  for (const char of lower) if (char === chars[position]) position++;
  return position === chars.length ? 4 : null;
}

/**
 * Filters and ranks docs search options for a query.
 *
 * Without text, matches keep their original order, and without tags as well
 * only pages are returned to keep the list short.
 *
 * @param options - All searchable options.
 * @param query - Raw search input, see {@link parseDocsQuery}.
 * @param limit - Maximum number of results.
 * @returns Matching options, best first.
 */
export function searchDocs(
  options: DocsSearchOption[],
  query: string,
  limit = 100
): DocsSearchOption[] {
  const { kinds, text } = parseDocsQuery(query);
  const candidates = options.filter((option) =>
    kinds ? kinds.has(option.kind) : text || option.kind === "page"
  );
  if (!text) return candidates.slice(0, limit);

  return candidates
    .flatMap((option) => {
      const score = scoreMatch(option.title, text);
      return score === null ? [] : [{ option, score }];
    })
    .toSorted(
      (a, b) =>
        a.score - b.score ||
        kindOrder.indexOf(a.option.kind) - kindOrder.indexOf(b.option.kind) ||
        a.option.title.length - b.option.title.length ||
        a.option.title.localeCompare(b.option.title)
    )
    .slice(0, limit)
    .map(({ option }) => option);
}
