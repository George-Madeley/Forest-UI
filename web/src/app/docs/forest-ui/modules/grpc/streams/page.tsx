import { docsPage, pageMetadata } from "~/utils/docsLibrary";

import Content from "./content.mdx";
import { grpcStreamsNavItem } from "./item";

export const metadata = pageMetadata(grpcStreamsNavItem);

export default docsPage(Content);
