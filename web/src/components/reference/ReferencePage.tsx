import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { notFound } from "next/navigation";

import NextLink from "~/components/NextLink";
import ReferenceDependencyTable from "~/components/reference/ReferenceDependencyTable";
import ReferenceExportSection from "~/components/reference/ReferenceExportSection";
import ReferenceLinks from "~/components/reference/ReferenceLinks";
import TocHeading from "~/components/toc/TocHeading";
import {
  apiCategories,
  ApiLibraryId,
  ApiModule,
  apiModules,
  isSingleModuleCategory,
} from "~/utils/api";

/**
 * Static params of a library's `api/[...slug]` route.
 *
 * @param library - The library.
 * @returns One slug per category and module page.
 */
export function getApiStaticParams(library: ApiLibraryId) {
  return [
    ...apiCategories[library]
      .filter((category) => !isSingleModuleCategory(category))
      .map((category) => category.path),
    ...apiModules[library].map((module) => module.path),
  ].map((path) => ({ slug: path.split("/") }));
}

function GuideLinks(props: {
  module: ApiModule;
  pageTitles: Map<string, string>;
}) {
  const guides = [
    ...new Set(
      props.module.symbols.flatMap((symbol) => symbol.guideHref ?? [])
    ),
  ];
  if (!guides.length) return null;

  return (
    <Typography>
      Guide:{" "}
      {guides.map((guide, index) => (
        <span key={guide}>
          {index > 0 && ", "}
          <Link component={NextLink} href={guide as Route}>
            {props.pageTitles.get(guide) ?? guide}
          </Link>
        </span>
      ))}
    </Typography>
  );
}

interface ReferencePageProps {
  library: ApiLibraryId;
  /**
   * Category or module path, split on `/`.
   */
  slug: string[];
  /**
   * Titles of the library's guide pages, by route.
   */
  pageTitles: Map<string, string>;
}

/**
 * A library's API page: a module's exports, or links to a category's modules.
 */
export default function ReferencePage(props: ReferencePageProps) {
  const path = props.slug.join("/");

  const module = apiModules[props.library].find(
    (module) => module.path === path
  );
  if (module) {
    const sources = [...new Set(module.symbols.map((symbol) => symbol.source))];
    return (
      <Stack spacing={4}>
        <GuideLinks module={module} pageTitles={props.pageTitles} />
        {module.symbols.map((symbol) => (
          <ReferenceExportSection key={symbol.href} symbol={symbol} />
        ))}
        <Stack spacing={2}>
          <TocHeading id="dependencies">Dependencies</TocHeading>
          <ReferenceDependencyTable file={sources} library={props.library} />
        </Stack>
      </Stack>
    );
  }

  const category = apiCategories[props.library].find(
    (category) => category.path === path
  );
  if (!category) notFound();

  return <ReferenceLinks modules={category.modules} />;
}
