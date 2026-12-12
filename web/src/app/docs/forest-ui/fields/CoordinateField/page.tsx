import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { coordinateFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(coordinateFieldNavItem);

export default docsPage(Content);
