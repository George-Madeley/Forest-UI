import type { Metadata } from "next";

import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { formNotificationsNavItem } from "./item";

export const metadata: Metadata = pageMetadata(formNotificationsNavItem);

export default docsPage(Content);
