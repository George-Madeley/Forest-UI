import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { resultNavItem } from "./item";

export const metadata = pageMetadata(resultNavItem);

export default docsPage(Content);
