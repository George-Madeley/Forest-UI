import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { appNavItem } from "./item";

export const metadata = pageMetadata(appNavItem);

export default docsPage(Content);
