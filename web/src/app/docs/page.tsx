import { redirect, RedirectType } from "next/navigation";

export default function Page() {
  redirect("/docs/lib", RedirectType.replace);
}
