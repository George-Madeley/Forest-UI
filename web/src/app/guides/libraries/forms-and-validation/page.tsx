import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesFormsAndValidationNavItem } from "./item";

export const metadata: Metadata = pageMetadata(
  librariesFormsAndValidationNavItem
);

export default guidePage(Content, librariesFormsAndValidationNavItem);
