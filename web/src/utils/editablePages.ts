import { existsSync, readdirSync } from "fs";
import { join } from "path";

/**
 * Sections of the site with pages written in MDX, under `src/app`.
 */
const MDX_SECTIONS = ["docs", "guides"];

/**
 * Routes under one section of `src/app` whose folder has a `content.mdx`.
 *
 * @param dir - Folder to search, relative to `src/app`.
 * @returns Routes such as `/docs/forest-ui/components/Account`.
 */
function findMdxPages(dir: string): string[] {
  const path = join(process.cwd(), "src", "app", dir);
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory() || /^[[_(]/.test(entry.name)) return [];
    const child = join(dir, entry.name);
    return [
      ...(existsSync(join(path, entry.name, "content.mdx"))
        ? [`/${child.split("\\").join("/")}`]
        : []),
      ...findMdxPages(child),
    ];
  });
}

/**
 * Docs and guide routes written in MDX, which "Edit this page" can open. Read
 * when the site is built; pages rendered later, in a standalone server without
 * the sources, get none.
 *
 * @returns Routes such as `/docs/forest-ui/components/Account`.
 */
export function getEditablePages(): string[] {
  return MDX_SECTIONS.flatMap(findMdxPages);
}
