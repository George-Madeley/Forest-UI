import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/learn/getting-started/Overview", RedirectType.replace);
}
