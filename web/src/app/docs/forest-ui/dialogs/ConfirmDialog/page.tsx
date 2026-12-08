import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { confirmDialogNavItem } from "./item";

export const metadata = pageMetadata(confirmDialogNavItem);

export default docsPage(Content);
