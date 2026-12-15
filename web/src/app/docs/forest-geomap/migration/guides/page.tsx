import type { Metadata } from "next";

import { MigrationGuidesPage } from "~/utils/migrationPages";

export const metadata: Metadata = {
  title: "Release guides",
  description: "The migration guide of every release.",
};

export default function Page() {
  return <MigrationGuidesPage library="geomap" />;
}
