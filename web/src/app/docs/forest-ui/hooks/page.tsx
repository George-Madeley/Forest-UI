import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { hooksNavItem } from "./item";

export const metadata = pageMetadata(hooksNavItem);

export default function Page() {
  return <ContentsSection section={hooksNavItem} />;
}
