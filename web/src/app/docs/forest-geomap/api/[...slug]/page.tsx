import ApiPage, { getApiStaticParams } from "~/components/api/ApiPage";

import { geoMapDocs } from "../../item";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApiStaticParams("geomap");
}

export default async function Page(props: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await props.params;
  return (
    <ApiPage library="geomap" pageTitles={geoMapDocs.pageTitles} slug={slug} />
  );
}
