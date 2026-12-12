import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { configViteNavItem } from "./item";

export const metadata = pageMetadata(configViteNavItem);

export default docsPage(Content);
