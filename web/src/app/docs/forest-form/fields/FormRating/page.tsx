import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formRatingNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formRatingNavItem);

export default docsPage(Content);
