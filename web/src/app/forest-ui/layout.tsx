import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { PageContainer } from "@toolpad/core/PageContainer";
import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { drawerClasses } from "@mui/material/Drawer";
import Footer from "~/components/Footer";
import Box from "@mui/material/Box";
import { listSubheaderClasses } from "@mui/material/ListSubheader";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { flatForestUiNavItem } from "./item";
import ScrollToTop from "~/components/ScrollToTop";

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
