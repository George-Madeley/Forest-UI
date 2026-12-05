import { existsSync, readdirSync } from "fs";
import { join } from "path";

/**
 * Folder of the docs routes, relative to the web workspace.
 */
const DOCS_DIR = join("src", "app", "docs");

/**
 * Docs routes written in MDX, which "Edit this page" can open. Read when the
 * site is built; pages rendered later, in a standalone server without the
 * sources, get none.
 *
 * @param dir - Folder to search, relative to `src/app/docs`.
 * @returns Routes such as `/docs/forest-ui/components/Account`.
 */
export function getEditablePages(dir = ""): string[] {
  const path = join(process.cwd(), DOCS_DIR, dir);
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory() || /^[[_(]/.test(entry.name)) return [];
    const child = join(dir, entry.name);
    return [
      ...(existsSync(join(path, entry.name, "content.mdx"))
        ? [`/docs/${child.split("\\").join("/")}`]
        : []),
      ...getEditablePages(child),
    ];
  });
}
