import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { modulesNavItem } from "./item";

export const metadata = pageMetadata(modulesNavItem);

export default function Page() {
  return <ContentsSection section={modulesNavItem} />;
}
