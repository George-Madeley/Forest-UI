import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesTauriNavItem } from "./item";

export const metadata: Metadata = pageMetadata(librariesTauriNavItem);

export default guidePage(Content, librariesTauriNavItem);
