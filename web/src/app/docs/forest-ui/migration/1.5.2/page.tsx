import {
  migrationGuideMetadata,
  migrationGuidePage,
} from "~/utils/migrationPages";

import Content from "./content.mdx";

export const metadata = migrationGuideMetadata("ui", "1.5.2");

export default migrationGuidePage(Content, "ui", "1.5.2");
