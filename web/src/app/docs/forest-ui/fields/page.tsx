import ContentsSection from "~/components/ContentsSection";
import { pageMetadata } from "~/utils/docsLibrary";

import { fieldsNavItem } from "./item";

export const metadata = pageMetadata(fieldsNavItem);

export default function Page() {
  return <ContentsSection section={fieldsNavItem} />;
}
