"use client";
import ErrorReport from "@forest/ui/components/ErrorReport";
import { useRouteError } from "react-router";

// The route's `ErrorBoundary` export, or its `errorElement`.
export function ErrorBoundary() {
  return <ErrorReport error={useRouteError()} fullPage />;
}
