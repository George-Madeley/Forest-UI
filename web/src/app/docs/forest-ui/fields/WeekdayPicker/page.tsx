import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { weekdayPickerNavItem } from "./item";

export const metadata: Metadata = pageMetadata(weekdayPickerNavItem);

export default docsPage(Content);
