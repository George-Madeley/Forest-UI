"use client";

import Chip from "@mui/material/Chip";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Markdown from "markdown-to-jsx/react";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import Code from "~/components/code/Code";
import SectionHeading from "~/components/layout/SectionHeading";
import NextLink from "~/components/NextLink";
import { RecentChange } from "~/utils/recentChanges";

/** Docs of the libraries whose pages list their recent changes. */
const libraries = [
  "/docs/forest-ui",
  "/docs/forest-geomap",
  "/docs/forest-form",
];

/** Each library's changes by route, fetched once per page load. */
const requests = new Map<string, Promise<Record<string, RecentChange[]>>>();

/**
 * Fetches a library's recent changes, sharing one request between pages.
 */
function fetchChanges(library: string) {
  let request = requests.get(library);
  if (!request) {
    request = fetch(`${library}/recent-changes.json`).then((response) =>
      response.ok ? response.json() : {}
    );
    requests.set(library, request);
  }
  return request;
}

/**
 * The changelog entries that touched the current docs page's subject, newest
 * first, each linking to its release. Renders nothing on pages without any.
 */
export default function RecentChanges() {
  const pathname = usePathname();
  const [loaded, setLoaded] = useState<{
    pathname: string;
    changes: RecentChange[];
  }>();
  const changes = loaded?.pathname === pathname ? loaded.changes : [];

  useEffect(() => {
    const library = libraries.find((route) => pathname.startsWith(`${route}/`));
    if (!library) return;
    let current = true;
    fetchChanges(library)
      .then(
        (byRoute) =>
          current && setLoaded({ pathname, changes: byRoute[pathname] ?? [] })
      )
      .catch(() => undefined);
    return () => {
      current = false;
    };
  }, [pathname]);

  if (!changes.length) return null;
  return (
    <Stack component="section" sx={{ mt: 4 }}>
      <SectionHeading id="recent-changes">Recent changes</SectionHeading>
      <List dense>
        {changes.map((change) => (
          <ListItem
            disableGutters
            divider
            key={`${change.version}-${change.subject}`}
            sx={{ gap: 1.5, flexWrap: "wrap" }}
          >
            <Link
              component={NextLink}
              href={`/changelog#v${change.version}` as Route}
              sx={{ minWidth: 48 }}
            >
              {change.version}
            </Link>
            <Chip
              label={change.typeLabel}
              size="small"
              sx={{ minWidth: 96 }}
              variant="outlined"
            />
            <Typography sx={{ flex: 1, minWidth: 200 }} variant="body2">
              <Markdown
                options={{ forceInline: true, overrides: { code: Code } }}
              >
                {change.subject}
              </Markdown>
            </Typography>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
