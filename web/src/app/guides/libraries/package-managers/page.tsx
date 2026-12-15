import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { librariesPackageManagersNavItem } from "./item";

export const metadata: Metadata = pageMetadata(librariesPackageManagersNavItem);

export default guidePage(Content, librariesPackageManagersNavItem);
