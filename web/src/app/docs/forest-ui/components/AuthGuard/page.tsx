import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { authGuardNavItem } from "./item";

export const metadata = pageMetadata(authGuardNavItem);

export default docsPage(Content);
