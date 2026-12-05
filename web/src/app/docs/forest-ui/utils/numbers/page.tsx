import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { numbersNavItem } from "./item";

export const metadata = pageMetadata(numbersNavItem);

export default docsPage(Content);
