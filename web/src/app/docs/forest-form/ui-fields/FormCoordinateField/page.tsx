import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formCoordinateFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formCoordinateFieldNavItem);

export default docsPage(Content);
