import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { grpcErrorsNavItem } from "./item";

export const metadata = pageMetadata(grpcErrorsNavItem);

export default docsPage(Content);
