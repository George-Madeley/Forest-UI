import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formSwitchNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formSwitchNavItem);

export default docsPage(Content);
