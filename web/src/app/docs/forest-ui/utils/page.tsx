import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { utilsNavItem } from "./item";

export const metadata = pageMetadata(utilsNavItem);

export default function Page() {
  return <ContentsSection section={utilsNavItem} />;
}
