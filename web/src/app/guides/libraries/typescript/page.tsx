import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesTypeScriptNavItem } from "./item";

export const metadata: Metadata = pageMetadata(librariesTypeScriptNavItem);

export default guidePage(Content, librariesTypeScriptNavItem);
