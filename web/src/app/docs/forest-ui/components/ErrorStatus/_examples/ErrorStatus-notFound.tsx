"use client";
import ErrorStatus from "@forest/ui/components/ErrorStatus";

// The catch-all route, e.g. routes/$.tsx or app/not-found.tsx
export default function NotFound() {
  return <ErrorStatus code={404} fullPage />;
}
