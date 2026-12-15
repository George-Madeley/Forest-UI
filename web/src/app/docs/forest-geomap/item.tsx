import { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Route } from "next";

import { migrationSection } from "~/constants/migrations";
import { DocsRoute } from "~/types/api";
import { NavigationItemExt } from "~/types/global";
import { createDocsLibrary } from "~/utils/docsLibrary";

import { geoMapControlsNavItem } from "./controls/item";
import { geoMapDevicesNavItem } from "./devices/item";
import { geoMapInstallationNavItem } from "./getting-started/Installation/item";
import { geoMapOverviewNavItem } from "./getting-started/Overview/item";
import { geoMapLayersNavItem } from "./layers/item";
import { geoMapMapNavItem } from "./map/item";
import { geoMapOfflineNavItem } from "./offline/item";
import { geoMapShapesNavItem } from "./shapes/item";

/**
 * The GeoMap guide pages, in reading order.
 */
export const geoMapGuideItems: NavigationItemExt<Route>[] = [
  geoMapMapNavItem,
  geoMapLayersNavItem,
  geoMapDevicesNavItem,
  geoMapShapesNavItem,
  geoMapControlsNavItem,
  geoMapOfflineNavItem,
];

/**
 * The Forest GeoMap docs' pages, before the Migration section.
 */
const pages: LayoutNavigation<DocsRoute> = [
  { kind: "header", title: "Getting Started" },
  geoMapOverviewNavItem,
  geoMapInstallationNavItem,
  { kind: "divider" },
  { kind: "header", title: "Forest GeoMap" },
  { title: "Contents", href: "/docs/forest-geomap" },
  { kind: "header", title: "Guides" },
  ...geoMapGuideItems,
];

/**
 * Navigation and search of the Forest GeoMap docs.
 */
export const geoMapDocs = createDocsLibrary(
  pages.concat(migrationSection("geomap")),
  "geomap"
);
