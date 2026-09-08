import { Outlet } from "react-router";
import DashboardLayout from "@forest/ui/components/DashboardLayout";

export default function Component() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
