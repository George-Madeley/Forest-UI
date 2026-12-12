import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { useEventListenerNavItem } from "./item";

export const metadata: Metadata = pageMetadata(useEventListenerNavItem);

export default docsPage(Content);
