import ErrorReport from "@forest/ui/components/ErrorReport";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <ErrorReport code={404} fullPage />
    </main>
  );
}
