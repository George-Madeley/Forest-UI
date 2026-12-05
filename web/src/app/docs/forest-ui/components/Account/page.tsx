import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { accountNavItem } from "./item";

export const metadata = pageMetadata(accountNavItem);

export default docsPage(Content);
