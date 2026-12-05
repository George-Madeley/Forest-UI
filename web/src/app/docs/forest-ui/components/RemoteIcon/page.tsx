import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { remoteIconNavItem } from "./item";

export const metadata = pageMetadata(remoteIconNavItem);

export default docsPage(Content);
