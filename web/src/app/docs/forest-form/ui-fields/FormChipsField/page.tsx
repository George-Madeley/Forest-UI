import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formChipsFieldNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formChipsFieldNavItem);

export default docsPage(Content);
