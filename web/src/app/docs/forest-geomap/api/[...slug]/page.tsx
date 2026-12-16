import ReferencePage, {
  getApiStaticParams,
} from "~/components/reference/ReferencePage";
import { apiMetadata } from "~/utils/docsLibrary";

import { geoMapDocs } from "../../item";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApiStaticParams("geomap");
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>;
}) {
  return apiMetadata("geomap", (await props.params).slug);
}

export default async function Page(props: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await props.params;
  return (
    <ReferencePage
      library="geomap"
      pageTitles={geoMapDocs.pageTitles}
      slug={slug}
    />
  );
}
