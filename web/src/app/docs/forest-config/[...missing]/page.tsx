import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page not found" };

// Sends unknown docs URLs to this library's not-found page, inside its layout,
// instead of the site's full-screen one.
export default function Page() {
  notFound();
}
