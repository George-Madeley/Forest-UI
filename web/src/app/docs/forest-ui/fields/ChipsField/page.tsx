import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { chipsFieldNavItem } from "./item";

export const metadata = pageMetadata(chipsFieldNavItem);

export default docsPage(Content);
