import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { startFolderStructureNavItem } from "./item";

export const metadata: Metadata = pageMetadata(startFolderStructureNavItem);

export default guidePage(Content, startFolderStructureNavItem);
