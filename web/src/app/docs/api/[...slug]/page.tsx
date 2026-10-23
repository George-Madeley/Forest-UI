import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { ComponentProps } from "react";

import ApiPageLinks from "~/components/api/ApiPageLinks";
import DependencyTable from "~/components/api/DependencyTable";
import ExportSection from "~/components/api/ExportSection";
import SectionHeading from "~/components/layout/SectionHeading";
import {
  apiCategories,
  ApiModule,
  apiModules,
  isSingleModuleCategory,
} from "~/utils/api";

import { pageTitles } from "../../item";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...apiCategories
      .filter((category) => !isSingleModuleCategory(category))
      .map((category) => category.path),
    ...apiModules.map((module) => module.path),
  ].map((path) => ({ slug: path.split("/") }));
}

function GuideLinks(props: { module: ApiModule }) {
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
          <Link component={NextLink} href={guide}>
            {pageTitles.get(guide) ?? guide}
          </Link>
        </span>
      ))}
    </Typography>
  );
}

export default async function Page(props: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await props.params;
  const path = slug.join("/");

  const module = apiModules.find((module) => module.path === path);
  if (module) {
    const sources = [...new Set(module.symbols.map((symbol) => symbol.source))];
    return (
      <Stack spacing={4}>
        <GuideLinks module={module} />
        {module.symbols.map((symbol) => (
          <ExportSection key={symbol.href} symbol={symbol} />
        ))}
        <Stack spacing={2}>
          <SectionHeading id="dependencies">Dependencies</SectionHeading>
          <DependencyTable
            file={sources as ComponentProps<typeof DependencyTable>["file"]}
          />
        </Stack>
      </Stack>
    );
  }

  const category = apiCategories.find((category) => category.path === path);
  if (!category) notFound();

  return <ApiPageLinks modules={category.modules} />;
}
