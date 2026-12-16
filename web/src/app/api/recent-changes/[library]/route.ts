import { DocsLibraryId } from "~/constants/links";
import {
  forestFormRecentChanges,
  forestGeoMapRecentChanges,
  forestUiRecentChanges,
} from "~/gen/recentChanges";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Each library's recent changes, by library id. */
const changes = {
  ui: forestUiRecentChanges,
  geomap: forestGeoMapRecentChanges,
  form: forestFormRecentChanges,
} satisfies Partial<Record<DocsLibraryId, unknown>>;

/**
 * Every library's changes, prerendered when the site is built.
 *
 * @returns The params of each library's route, e.g. `ui`.
 */
export function generateStaticParams() {
  return Object.keys(changes).map((library) => ({ library }));
}

/**
 * The recent changes of each of a library's docs pages, fetched by the page's
 * Recent changes section instead of being embedded in every page.
 *
 * @returns The changes by route, as JSON.
 */
export async function GET(
  _: Request,
  ctx: { params: Promise<{ library: string }> }
): Promise<Response> {
  const { library } = await ctx.params;
  // dynamicParams is false, so only the libraries' keys reach here.
  return Response.json(changes[library as keyof typeof changes]);
}
