import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { passwordFieldNavItem } from "./item";

export const metadata = pageMetadata(passwordFieldNavItem);

export default docsPage(Content);
