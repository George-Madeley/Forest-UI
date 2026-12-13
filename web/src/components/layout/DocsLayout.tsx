import DashboardLayout from "@forest/ui/components/DashboardLayout";
import { dashboardListClasses } from "@forest/ui/components/DashboardList";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

import DocumentContainer from "~/components/layout/DocumentContainer";
import LibrarySwitcher from "~/components/layout/LibrarySwitcher";
import LibrarySearch from "~/components/LibrarySearch";
import { DocsLibraryId, docsLinks } from "~/constants/links";
import { DocsLibraryNavigation } from "~/utils/docsLibrary";
import { getEditablePages } from "~/utils/editablePages";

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
      sidebarExpandedWidth={240}
      size="small"
      slots={{
        appTitle: <LibrarySwitcher current={props.library} />,
        toolbarActions: (
          <Stack direction="row" sx={{ flex: 1, minWidth: 0 }}>
            <Stack sx={{ flex: 1, minWidth: 0, alignItems: "center" }}>
              <LibrarySearch
                indexUrls={[`${library?.href}/search.json`]}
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
      <DocumentContainer
        editablePages={getEditablePages()}
        hideIcons
        hideLastBreadcrumb
        navigation={props.docs.breadcrumbNavigation}
        routeNavigationMap={props.docs.flatNavigation}
      >
        {props.children}
      </DocumentContainer>
    </DashboardLayout>
  );
}
