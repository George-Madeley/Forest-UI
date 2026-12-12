import { configDocs } from "../item";

export const dynamic = "force-static";

/**
 * The library's search index, fetched by the search box on first use instead
 * of being embedded in every page.
 *
 * @returns The search options as JSON.
 */
export function GET() {
  return Response.json(configDocs.searchOptions);
}
