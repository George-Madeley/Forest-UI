import ReferencePage, {
  getApiStaticParams,
} from "~/components/reference/ReferencePage";
import { apiMetadata } from "~/utils/docsLibrary";

import { formDocs } from "../../item";

export const dynamicParams = false;

export function generateStaticParams() {
  return getApiStaticParams("form");
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>;
}) {
  return apiMetadata("form", (await props.params).slug);
}

export default async function Page(props: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await props.params;
  return (
    <ReferencePage
      library="form"
      pageTitles={formDocs.pageTitles}
      slug={slug}
    />
  );
}
