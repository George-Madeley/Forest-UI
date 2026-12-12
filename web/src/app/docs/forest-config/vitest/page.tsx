import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configVitestNavItem } from "./item";

export const metadata = pageMetadata(configVitestNavItem);

export default docsPage(Content);
