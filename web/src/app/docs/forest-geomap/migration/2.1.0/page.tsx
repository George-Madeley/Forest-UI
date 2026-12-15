import {
  migrationGuideMetadata,
  migrationGuidePage,
} from "~/utils/migrationPages";

import Content from "./content.mdx";

export const metadata = migrationGuideMetadata("geomap", "2.1.0");

export default migrationGuidePage(Content, "geomap", "2.1.0");
