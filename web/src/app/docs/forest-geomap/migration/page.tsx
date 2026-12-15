import type { Metadata } from "next";

import { MigrationPlannerPage } from "~/utils/migrationPages";

export const metadata: Metadata = {
  title: "Upgrade planner",
  description: "The migration guides of every release between two versions.",
};

export default function Page() {
  return <MigrationPlannerPage library="geomap" />;
}
