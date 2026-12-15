import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesOtherLibrariesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(librariesOtherLibrariesNavItem);

export default guidePage(Content, librariesOtherLibrariesNavItem);
