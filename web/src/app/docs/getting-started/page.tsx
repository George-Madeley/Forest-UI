import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/docs/getting-started/Overview", RedirectType.replace);
}
