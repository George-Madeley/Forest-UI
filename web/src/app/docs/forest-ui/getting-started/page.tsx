import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/docs/forest-ui/getting-started/Overview", RedirectType.replace);
}
