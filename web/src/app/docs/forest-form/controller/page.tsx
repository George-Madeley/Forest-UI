import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formControllerNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formControllerNavItem);

export default docsPage(Content);
