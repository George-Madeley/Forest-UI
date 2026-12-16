import ReferencePage, {
  getApiStaticParams,
} from "~/components/reference/ReferencePage";
import { apiMetadata } from "~/utils/docsLibrary";

import { uiDocs } from "../../item";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApiStaticParams("ui");
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>;
}) {
  return apiMetadata("ui", (await props.params).slug);
}

export default async function Page(props: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await props.params;
  return (
    <ReferencePage library="ui" pageTitles={uiDocs.pageTitles} slug={slug} />
  );
}
