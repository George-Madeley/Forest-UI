"use client";
import ErrorReport from "@forest/ui/components/ErrorReport";

// The catch-all route, e.g. routes/$.tsx or app/not-found.tsx
export default function NotFound() {
  return <ErrorReport code={404} fullPage />;
}
