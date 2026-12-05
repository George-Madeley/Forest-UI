import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useEventListenerNavItem } from "./item";

export const metadata = pageMetadata(useEventListenerNavItem);

export default docsPage(Content);
