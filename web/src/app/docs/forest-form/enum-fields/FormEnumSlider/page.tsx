import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formEnumSliderNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formEnumSliderNavItem);

export default docsPage(Content);
