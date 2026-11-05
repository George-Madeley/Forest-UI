import ApiPage, { getApiStaticParams } from "~/components/api/ApiPage";

import { uiDocs } from "../../item";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApiStaticParams("ui");
}

export default async function Page(props: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await props.params;
  return <ApiPage library="ui" pageTitles={uiDocs.pageTitles} slug={slug} />;
}
