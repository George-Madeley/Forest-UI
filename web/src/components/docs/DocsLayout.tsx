import DashboardLayout from "@forest/ui/components/DashboardLayout";
import { dashboardListClasses } from "@forest/ui/components/DashboardList";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

import DocsContainer from "~/components/docs/DocsContainer";
import DocsLibrarySwitcher from "~/components/docs/DocsLibrarySwitcher";
import DocsNotiOffset from "~/components/docs/DocsNotiOffset";
import SearchBox from "~/components/search/SearchBox";
import { DocsLibraryId, docsLinks } from "~/constants/links";
import { DocsLibraryNavigation } from "~/utils/docsLibrary";
import { getEditablePages } from "~/utils/editablePages";

/** Width of the docs sidebar, in pixels. */
const SIDEBAR_WIDTH = 240;

interface DocsLayoutProps extends PropsWithChildren {
  /**
   * The library these docs belong to.
   */
  library: DocsLibraryId;
  /**
   * The library's navigation and search.
   */
  docs: DocsLibraryNavigation;
}

/**
 * The docs dashboard of one library, with its own navigation and search, and a
 * switcher to the other libraries' docs.
 */
export default function DocsLayout(props: DocsLayoutProps) {
  const library = docsLinks.find((item) => item.id === props.library);

  return (
    <DashboardLayout
      branding={{ title: library?.title, homeUrl: "/", logo: library?.icon }}
      disableCollapsibleSidebar
      hideIcons
      navigation={props.docs.navigation}
      sidebarExpandedWidth={SIDEBAR_WIDTH}
      size="small"
      slots={{
        appTitle: <DocsLibrarySwitcher current={props.library} />,
        toolbarActions: (
          <Stack direction="row" sx={{ flex: 1, minWidth: 0 }}>
            <Stack sx={{ flex: 1, minWidth: 0, alignItems: "center" }}>
              <SearchBox
                indexUrls={[`/api/search/${props.library}`]}
                sx={{
                  maxWidth: { xs: "100%", sm: "75%", md: "50%" },
                  minWidth: { xs: 0, md: "300px" },
                }}
              />
            </Stack>
            <ThemeSwitcher />
          </Stack>
        ),
      }}
      sx={{
        [`& .${dashboardListClasses.header}`]: {
          pt: 2,
        },
      }}
    >
      <DocsNotiOffset sidebarWidth={SIDEBAR_WIDTH} />
      <DocsContainer
        editablePages={getEditablePages()}
        hideIcons
        hideLastBreadcrumb
        navigation={props.docs.breadcrumbNavigation}
        routeNavigationMap={props.docs.flatNavigation}
      >
        {props.children}
      </DocsContainer>
    </DashboardLayout>
  );
}
