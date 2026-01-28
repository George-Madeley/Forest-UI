import Box from "@mui/material/Box";
import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { drawerClasses } from "@mui/material/Drawer";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { listSubheaderClasses } from "@mui/material/ListSubheader";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { PageContainer } from "@toolpad/core/PageContainer";

import Footer from "~/components/Footer";
import ScrollToTop from "~/components/ScrollToTop";

import { flatForestUiNavItem } from "./item";

export default function Layout(props: LayoutProps<"/">) {
  return (
    <DashboardLayout
      disableCollapsibleSidebar
      sx={{
        [`& .${drawerClasses.root}`]: {
          [`& .${buttonBaseClasses.root}`]: {
            pt: 0,
            pb: 0,
            height: "32px",
          },
          [`& .${listSubheaderClasses.root}`]: {
            color: "text.primary",
          },
          [`& .${listItemIconClasses.root}`]: {
            display: "none",
          },
        },
      }}
    >
      <PageContainer>
        <Box sx={{ flex: 1 }}>{props.children}</Box>
        <Footer flatNavigation={flatForestUiNavItem} />
        <ScrollToTop />
      </PageContainer>
    </DashboardLayout>
  );
}
