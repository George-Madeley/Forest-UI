import { configDocs } from "~/app/docs/forest-config/item";
import { formDocs } from "~/app/docs/forest-form/item";
import { geoMapDocs } from "~/app/docs/forest-geomap/item";
import { uiDocs } from "~/app/docs/forest-ui/item";
import { guideSearchOptions } from "~/app/guides/item";
import { DocsLibraryId } from "~/constants/links";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Each search index, by library id, and the guides'. */
const indexes = {
  ui: uiDocs.searchOptions,
  geomap: geoMapDocs.searchOptions,
  form: formDocs.searchOptions,
  config: configDocs.searchOptions,
  guides: guideSearchOptions,
} satisfies Record<DocsLibraryId | "guides", unknown>;

/**
 * Every index, prerendered when the site is built.
 *
 * @returns The params of each index's route, e.g. `ui`.
 */
export function generateStaticParams() {
  return Object.keys(indexes).map((index) => ({ index }));
}

/**
 * A search index, fetched by the search boxes on first use instead of being
 * embedded in every page.
 *
 * @returns The search options as JSON.
 */
export async function GET(
  _: Request,
  ctx: { params: Promise<{ index: string }> }
): Promise<Response> {
  const { index } = await ctx.params;
  // dynamicParams is false, so only the indexes' keys reach here.
  return Response.json(indexes[index as keyof typeof indexes]);
}
