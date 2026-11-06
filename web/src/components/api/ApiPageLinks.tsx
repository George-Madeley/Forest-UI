import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import type { Route } from "next";

import Code from "~/components/code/Code";
import NextLink from "~/components/NextLink";
import { ApiModule } from "~/utils/api";

/**
 * Labels a module with its source folder, e.g. "`DashboardLayout` components"
 * or "`navigation` types".
 */
function ModuleLabel(props: { module: ApiModule }) {
  const folder = props.module.path.split("/")[0];
  if (props.module.path === folder) return props.module.title;
  return (
    <>
      <Code>{props.module.title}</Code> {folder}
    </>
  );
}

interface ApiPageLinksProps {
  modules: ApiModule[];
}

/**
 * Lists links to module API pages.
 */
export default function ApiPageLinks(props: ApiPageLinksProps) {
  return (
    <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
      {props.modules.map((module) => (
        <Link
          component={NextLink}
          href={module.href as Route}
          key={module.path}
        >
          <ModuleLabel module={module} />
        </Link>
      ))}
    </Stack>
  );
}
