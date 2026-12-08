import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { fileDropZoneNavItem } from "./item";

export const metadata = pageMetadata(fileDropZoneNavItem);

export default docsPage(Content);
