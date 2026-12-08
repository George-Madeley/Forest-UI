import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { dialogsGuideNavItem } from "./item";

export const metadata = pageMetadata(dialogsGuideNavItem);

export default docsPage(Content);
