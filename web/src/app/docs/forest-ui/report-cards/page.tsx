import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { reportCardsNavItem } from "./item";

export const metadata = pageMetadata(reportCardsNavItem);

export default function Page() {
  return <ContentsSection section={reportCardsNavItem} />;
}
