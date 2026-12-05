import { apiCategories, ApiLibraryId } from "~/utils/api";

import HeroTagChip, { HeroFact } from "./HeroTagChip";

/**
 * Number of modules in a category of a library's API, counted from the
 * generated reference so it stays in step with each release.
 *
 * @param library - The library.
 * @param category - Top-level source folder, e.g. `components`.
 * @returns How many modules the category has; 0 if it has none.
 */
function countModules(library: ApiLibraryId, category: string): number {
  return (
    apiCategories[library].find(({ path }) => path === category)?.modules
      .length ?? 0
  );
}

const iconCount =
  apiCategories.ui
    .find(({ path }) => path === "icons")
    ?.modules.flatMap(({ symbols }) => symbols)
    .filter(({ kind }) => kind === "component").length ?? 0;

const facts: HeroFact[] = [
  {
    value: `${countModules("ui", "components")}`,
    label: "components",
    href: "/docs/forest-ui/components",
  },
  {
    value: `${countModules("ui", "hooks")}`,
    label: "hooks",
    href: "/docs/forest-ui/hooks",
  },
  {
    value: `${iconCount}`,
    label: "custom icons",
    href: "/docs/forest-ui/components/Icons",
  },
  {
    value: `${countModules("geomap", "components")}`,
    label: "map components",
    href: "/docs/forest-geomap",
  },
  {
    value: "Claude Code",
    label: "plugin included",
    href: "/docs/forest-ui/getting-started/ClaudePlugin",
  },
  {
    value: "4",
    label: "router adapters",
    href: "/docs/forest-ui/modules/app",
  },
];

/**
 * The tag above the hero: the facts are counted here on the server, so the API
 * reference they come from never reaches the browser, and the client picks one.
 *
 * @returns The tag.
 */
export default function HeroTag() {
  return <HeroTagChip facts={facts} />;
}
