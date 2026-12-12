import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { weekdayPickerNavItem } from "./item";

export const metadata = pageMetadata(weekdayPickerNavItem);

export default docsPage(Content);
