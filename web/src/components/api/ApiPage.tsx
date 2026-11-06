import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { notFound } from "next/navigation";

import ApiPageLinks from "~/components/api/ApiPageLinks";
import DependencyTable from "~/components/api/DependencyTable";
import ExportSection from "~/components/api/ExportSection";
import SectionHeading from "~/components/layout/SectionHeading";
import NextLink from "~/components/NextLink";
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

interface ApiPageProps {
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
export default function ApiPage(props: ApiPageProps) {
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
          <ExportSection key={symbol.href} symbol={symbol} />
        ))}
        <Stack spacing={2}>
          <SectionHeading id="dependencies">Dependencies</SectionHeading>
          <DependencyTable file={sources} library={props.library} />
        </Stack>
      </Stack>
    );
  }

  const category = apiCategories[props.library].find(
    (category) => category.path === path
  );
  if (!category) notFound();

  return <ApiPageLinks modules={category.modules} />;
}
