import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { macAddressFieldNavItem } from "./item";

export const metadata = pageMetadata(macAddressFieldNavItem);

export default docsPage(Content);
