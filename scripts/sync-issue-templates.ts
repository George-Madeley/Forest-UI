/**
 * @packageDocumentation
 *
 * Rewrites the `version` dropdown of every GitHub issue template to list
 * `Unreleased` followed by every stable release, newest first.
 *
 * Intended to be run by `semantic-release` (via `@semantic-release/exec`)
 * during the `prepare` step, before the new tag exists, so the upcoming
 * version is passed as an argument and merged with the existing `v*` tags.
 * Prereleases are skipped.
 *
 * @example
 * ```bash
 * ts-node ./scripts/sync-issue-templates 1.2.3
 * ```
 */

import { execSync } from "node:child_process";
import fs from "node:fs";
import process from "node:process";

import { globSync } from "glob";
import { isMap, isSeq, parseDocument } from "yaml";

const STABLE = /^v?(\d+)\.(\d+)\.(\d+)$/;

const parse = (tag: string): number[] | undefined =>
  STABLE.exec(tag.trim())?.slice(1).map(Number);

const compareDesc = (a: number[], b: number[]): number =>
  b[0] - a[0] || b[1] - a[1] || b[2] - a[2];

const tags: string[] = execSync("git tag --list 'v*'", { encoding: "utf8" })
  .split("\n")
  .concat(process.argv[2] ?? []);

const versions: string[] = [
  ...new Set(
    tags
      .map(parse)
      .filter((v): v is number[] => !!v)
      .sort(compareDesc)
      .map((v) => `v${v.join(".")}`)
  ),
];

for (const file of globSync(".github/ISSUE_TEMPLATE/*.{yaml,yml}")) {
  const doc = parseDocument(fs.readFileSync(file, "utf8"));
  const body = doc.get("body");
  if (!isSeq(body)) continue;

  let changed = false;
  for (const field of body.items) {
    if (!isMap(field) || field.get("id") !== "version") continue;
    doc.setIn(
      ["body", body.items.indexOf(field), "attributes", "options"],
      doc.createNode(["Unreleased", ...versions])
    );
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(
      file,
      doc.toString({ lineWidth: 0, flowCollectionPadding: false })
    );
    console.log(`Updated ${file} -> ${versions.length} versions`);
  }
}
