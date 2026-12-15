import { guideSearchOptions } from "../item";

export const dynamic = "force-static";

/**
 * The guides' search index, fetched by the site search on first use instead
 * of being embedded in every page.
 *
 * @returns The search options as JSON.
 */
export function GET() {
  return Response.json(guideSearchOptions);
}
