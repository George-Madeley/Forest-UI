import { join } from "path";

import { getEditablePages } from "~/utils/editablePages";

import { mdxToMarkdown } from "../../../../../../packages/forest-ui-claude/scripts/mdxToMarkdown";

export const dynamic = "force-static";
export const dynamicParams = false;

/**
 * Every docs page written in MDX, prerendered when the site is built.
 *
 * @returns The params of each page's route, e.g. `docs/forest-ui/components/Account`.
 */
export function generateStaticParams() {
  return getEditablePages().map((page) => ({
    route: page.split("/").filter(Boolean),
  }));
}

/**
 * A docs page as plain markdown, converted from its `content.mdx` the way the
 * Claude plugin's guides are, with links kept as routes of this site.
 *
 * @returns The page's markdown.
 */
export async function GET(
  _: Request,
  ctx: { params: Promise<{ route: string[] }> }
): Promise<Response> {
  const { route } = await ctx.params;
  const markdown = mdxToMarkdown(
    join(process.cwd(), "src", "app", ...route, "content.mdx"),
    { path: "", resolve: (target) => target }
  );

  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
