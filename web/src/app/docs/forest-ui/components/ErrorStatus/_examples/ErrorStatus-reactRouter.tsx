"use client";
import ErrorStatus from "@forest/ui/components/ErrorStatus";
import { useRouteError } from "react-router";

// The route's `ErrorBoundary` export, or its `errorElement`.
export function ErrorBoundary() {
  return <ErrorStatus error={useRouteError()} fullPage />;
}
