import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/docs/forest-form/getting-started/Overview", RedirectType.replace);
}
