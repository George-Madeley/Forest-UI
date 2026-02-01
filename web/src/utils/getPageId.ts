"use server";

import { basename, dirname } from "path";

export default async function getPageId(filename: string) {
  return (
    basename(dirname(filename))
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .toLowerCase() ?? ""
  );
}
