import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect(
    "/docs/forest-geomap/getting-started/Overview",
    RedirectType.replace
  );
}
