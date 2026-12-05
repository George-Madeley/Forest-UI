import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { geoMapOfflineNavItem } from "./item";

export const metadata = pageMetadata(geoMapOfflineNavItem);

export default docsPage(Content);
