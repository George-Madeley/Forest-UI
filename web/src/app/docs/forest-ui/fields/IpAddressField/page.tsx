import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { ipAddressFieldNavItem } from "./item";

export const metadata = pageMetadata(ipAddressFieldNavItem);

export default docsPage(Content);
