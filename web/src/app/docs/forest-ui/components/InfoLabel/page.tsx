import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { infoLabelNavItem } from "./item";

export const metadata: Metadata = pageMetadata(infoLabelNavItem);

export default docsPage(Content);
