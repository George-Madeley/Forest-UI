import type { Metadata } from "next";

import { pageMetadata } from "~/utils/docsLibrary";
import { guidePage } from "~/utils/guidePage";

import Content from "./content.mdx";
import { startViteReactRouterNavItem } from "./item";

export const metadata: Metadata = pageMetadata(startViteReactRouterNavItem);

export default guidePage(Content, startViteReactRouterNavItem);
