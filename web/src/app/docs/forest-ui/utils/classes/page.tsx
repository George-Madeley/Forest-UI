import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { classesNavItem } from "./item";

export const metadata = pageMetadata(classesNavItem);

export default docsPage(Content);
