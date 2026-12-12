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
 * Navigation and search of the Forest UI docs.
 */
export const uiDocs = createDocsLibrary(
  [
    { kind: "header", title: "Getting Started" },
    overviewNavItem,
    installationNavItem,
    usageNavItem,
    themingNavItem,
    claudePluginNavItem,
    { kind: "divider" },
    { kind: "header", title: "Forest UI" },
    { title: "Contents", href: "/docs/forest-ui" },
    ...[
      componentsNavItem,
      fieldsNavItem,
      reportCardsNavItem,
      dialogsNavItem,
      hooksNavItem,
      modulesNavItem,
      stylesNavItem,
      utilsNavItem,
    ].flatMap(toHeaderSection),
  ],
  "ui"
);
