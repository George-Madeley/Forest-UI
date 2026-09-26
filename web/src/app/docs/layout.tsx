import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import { PropsWithChildren } from "react";

import DocumentContainer from "~/components/layout/DocumentContainer";
import branding from "~/styles/branding";

import { flatForestUiNavItem, forestUiNavItem } from "./item";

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
        toolbarActions: <ThemeSwitcher />,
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
