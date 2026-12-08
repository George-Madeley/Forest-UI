import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { dialogsNavItem } from "./item";

export const metadata = pageMetadata(dialogsNavItem);

export default function Page() {
  return <ContentsSection section={dialogsNavItem} />;
}
