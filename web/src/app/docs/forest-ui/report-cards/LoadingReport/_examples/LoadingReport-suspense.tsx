"use client";
import LoadingReport from "@forest/ui/components/LoadingReport";
import { lazy, Suspense } from "react";

// @ts-expect-error example module
const Dashboard = lazy(() => import("./Dashboard"));

export default function App() {
  return (
    <Suspense fallback={<LoadingReport fullPage />}>
      <Dashboard />
    </Suspense>
  );
}
