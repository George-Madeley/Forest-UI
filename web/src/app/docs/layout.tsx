import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

import DocumentContainer from "~/components/layout/DocumentContainer";
import LibrarySearch from "~/components/LibrarySearch";
import branding from "~/styles/branding";

import {
  flatForestUiNavItem,
  forestUiNavItem,
  forestUiSearchOptions,
} from "./item";

export default function Layout(props: PropsWithChildren) {
  return (
    <DashboardLayout
      branding={branding}
      disableCollapsibleSidebar
      drawerExpandedWidth={240}
      hideIcons
      navigation={forestUiNavItem}
      size="small"
      slots={{
        toolbarActions: (
          <Stack direction="row" sx={{ flex: 1 }}>
            <Stack sx={{ flex: 1, alignItems: "center" }}>
              <LibrarySearch
                options={forestUiSearchOptions}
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
    >
      <DocumentContainer
        hideIcons
        navigation={forestUiNavItem}
        routeNavigationMap={flatForestUiNavItem}
      >
        {props.children}
      </DocumentContainer>
    </DashboardLayout>
  );
}
