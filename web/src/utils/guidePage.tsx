import { existsSync, readFileSync } from "fs";
import type { Route } from "next";
import { join } from "path";
import { ComponentType } from "react";

import { findGuide } from "~/app/guides/item";
import GuideArticle from "~/components/guides/GuideArticle";
import { NavigationItemExt } from "~/types/global";

/** Average reading speed of technical prose, in words a minute. */
const WORDS_PER_MINUTE = 200;

/**
 * How long a guide takes to read, from the words of its `content.mdx`
 * outside code blocks. Read when the site is built.
 *
 * @param href - The guide's route.
 * @returns Whole minutes, at least 1.
 */
function readingMinutes(href: string): number {
  const file = join(process.cwd(), "src", "app", href, "content.mdx");
  if (!existsSync(file)) return 1;
  const prose = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * A guide's page: its MDX content under the guide's header, with progress and
 * links to the articles either side.
 *
 * @param Content - The compiled `content.mdx`.
 * @param item - The guide's navigation item.
 * @returns The page component.
 */
export function guidePage(
  Content: ComponentType,
  item: NavigationItemExt<Route>
) {
  return function Page() {
    const location = findGuide(item.href);
    if (!location) throw new Error(`${item.href} isn't in any guide track`);
    return (
      <GuideArticle location={location} minutes={readingMinutes(item.href)}>
        <Content />
      </GuideArticle>
    );
  };
}
