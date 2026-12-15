import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { patternsIndexFilesNavItem } from "./item";

export const metadata: Metadata = pageMetadata(patternsIndexFilesNavItem);

export default guidePage(Content, patternsIndexFilesNavItem);
