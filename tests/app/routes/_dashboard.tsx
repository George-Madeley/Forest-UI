import { Outlet } from "react-router";
import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import { navigation } from "~/navigation";
import PageContainer from "@forest/ui/components/PageContainer";
import BugReportIcon from "@mui/icons-material/BugReport";

export default function Component() {
  return (
    <DashboardLayout
      navigation={navigation}
      slots={{ toolbarActions: <ThemeSwitcher /> }}
      branding={{
        title: "Test App",
        homeUrl: "/",
        logo: <BugReportIcon />,
      }}
    >
      <PageContainer
        navigation={navigation}
        breadcrumbLimit={2}
        hideLastBreadcrumb
        slotProps={{
          container: {
            maxWidth: false,
          },
        }}
      >
        <Outlet />
      </PageContainer>
    </DashboardLayout>
  );
}
