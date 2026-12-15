import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesTanstackQueryNavItem } from "./item";

export const metadata: Metadata = pageMetadata(librariesTanstackQueryNavItem);

export default guidePage(Content, librariesTanstackQueryNavItem);
