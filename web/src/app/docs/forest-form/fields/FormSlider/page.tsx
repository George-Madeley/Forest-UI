import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formSliderNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formSliderNavItem);

export default docsPage(Content);
