import { LayoutNavigation } from "@forest/ui/types/navigation";

import { migrationSection } from "~/constants/migrations";
import { DocsRoute } from "~/types/api";
import { createDocsLibrary, toHeaderSection } from "~/utils/docsLibrary";

import { componentsNavItem } from "./components/item";
import { dialogsNavItem } from "./dialogs/item";
import { fieldsNavItem } from "./fields/item";
import { claudePluginNavItem } from "./getting-started/ClaudePlugin/item";
import { installationNavItem } from "./getting-started/Installation/item";
import { overviewNavItem } from "./getting-started/Overview/item";
import { themingNavItem } from "./getting-started/Theming/item";
import { usageNavItem } from "./getting-started/Usage/item";
import { hooksNavItem } from "./hooks/item";
import { modulesNavItem } from "./modules/item";
import { reportCardsNavItem } from "./report-cards/item";
import { stylesNavItem } from "./styles/item";
import { utilsNavItem } from "./utils/item";

/**
 * The Forest UI docs' pages before its sections.
 */
const pages: LayoutNavigation<DocsRoute> = [
  { kind: "header", title: "Getting Started" },
  overviewNavItem,
  installationNavItem,
  usageNavItem,
  themingNavItem,
  claudePluginNavItem,
  { kind: "divider" },
  { kind: "header", title: "Forest UI" },
  { title: "Contents", href: "/docs/forest-ui" },
];

/**
 * The library's sections, each a header followed by its pages.
 */
const sections: LayoutNavigation<DocsRoute> = [
  componentsNavItem,
  fieldsNavItem,
  reportCardsNavItem,
  dialogsNavItem,
  hooksNavItem,
  modulesNavItem,
  stylesNavItem,
  utilsNavItem,
].flatMap(toHeaderSection);

/**
 * Navigation and search of the Forest UI docs.
 */
export const uiDocs = createDocsLibrary(
  pages.concat(sections, migrationSection("ui")),
  "ui"
);
