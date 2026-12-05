import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { componentsNavItem } from "./item";

export const metadata = pageMetadata(componentsNavItem);

export default function Page() {
  return <ContentsSection section={componentsNavItem} />;
}
