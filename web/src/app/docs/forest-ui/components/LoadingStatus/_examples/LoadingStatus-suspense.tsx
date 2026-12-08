"use client";
import LoadingStatus from "@forest/ui/components/LoadingStatus";
import { lazy, Suspense } from "react";

// @ts-expect-error example module
const Dashboard = lazy(() => import("./Dashboard"));

export default function App() {
  return (
    <Suspense fallback={<LoadingStatus fullPage />}>
      <Dashboard />
    </Suspense>
  );
}
