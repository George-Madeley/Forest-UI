import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { responsiveButtonNavItem } from "./item";

export const metadata = pageMetadata(responsiveButtonNavItem);

export default docsPage(Content);
