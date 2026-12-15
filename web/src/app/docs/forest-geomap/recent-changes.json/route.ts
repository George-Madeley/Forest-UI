import { forestGeoMapRecentChanges } from "~/gen/recentChanges";

export const dynamic = "force-static";

/**
 * The recent changes of each docs page, fetched by the page's Recent changes
 * section instead of being embedded in every page.
 *
 * @returns The changes by route, as JSON.
 */
export function GET() {
  return Response.json(forestGeoMapRecentChanges);
}
