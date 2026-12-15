import {
  migrationGuideMetadata,
  migrationGuidePage,
} from "~/utils/migrationPages";

import Content from "./content.mdx";

export const metadata = migrationGuideMetadata("ui", "2.1.0");

export default migrationGuidePage(Content, "ui", "2.1.0");
