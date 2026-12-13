import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formCustomInputsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formCustomInputsNavItem);

export default docsPage(Content);
