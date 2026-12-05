import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { stylesNavItem } from "./item";

export const metadata = pageMetadata(stylesNavItem);

export default function Page() {
  return <ContentsSection section={stylesNavItem} />;
}
