"use client";
import Account from "@forest/ui/components/Account";
import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import Stack from "@mui/material/Stack";
import { PropsWithChildren } from "react";

export default function Layout({ children }: Required<PropsWithChildren>) {
  return (
    <DashboardLayout
      navigation={[]}
      slots={{
        toolbarActions: (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <ThemeSwitcher />
            <Account />
          </Stack>
        ),
      }}
    >
      {children}
    </DashboardLayout>
  );
}
