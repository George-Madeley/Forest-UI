import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { editorDialogNavItem } from "./item";

export const metadata = pageMetadata(editorDialogNavItem);

export default docsPage(Content);
