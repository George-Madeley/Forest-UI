import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/forest-ui/lib", RedirectType.replace);
}
