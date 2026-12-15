import {
  migrationGuideMetadata,
  migrationGuidePage,
} from "~/utils/migrationPages";

import Content from "./content.mdx";

export const metadata = migrationGuideMetadata("geomap", "3.0.0");

export default migrationGuidePage(Content, "geomap", "3.0.0");
