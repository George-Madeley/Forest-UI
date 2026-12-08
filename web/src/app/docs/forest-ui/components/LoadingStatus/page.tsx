import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { loadingStatusNavItem } from "./item";

export const metadata = pageMetadata(loadingStatusNavItem);

export default docsPage(Content);
