import type { Route } from "next";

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
 * Navigation and search of the Forest GeoMap docs.
 */
export const geoMapDocs = createDocsLibrary(
  [
    { kind: "header", title: "Getting Started" },
    geoMapOverviewNavItem,
    geoMapInstallationNavItem,
    { kind: "divider" },
    { kind: "header", title: "Forest GeoMap" },
    geoMapMapNavItem,
    geoMapLayersNavItem,
    geoMapDevicesNavItem,
    geoMapShapesNavItem,
    geoMapControlsNavItem,
    geoMapOfflineNavItem,
  ],
  "geomap"
);
