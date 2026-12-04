import { pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { claudePluginNavItem } from "./item";

export const metadata = pageMetadata(claudePluginNavItem);

export default function Page() {
  return <Content />;
}
