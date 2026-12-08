import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { dialogsProviderNavItem } from "./item";

export const metadata = pageMetadata(dialogsProviderNavItem);

export default docsPage(Content);
