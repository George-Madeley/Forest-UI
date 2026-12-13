import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formWeekdayPickerNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formWeekdayPickerNavItem);

export default docsPage(Content);
