import { readFileSync } from "fs";
import { resolve } from "path";

import MarkdownContent from "~/components/markdown/MarkdownContent";

interface MarkdownFileProps {
  /**
   * Path of the markdown file, relative to the repository root.
   */
  path: string;
}

/**
 * Renders a markdown file from the repository, read when the page is built,
 * so generated files such as the changelog can't break the build the way an
 * MDX import of them could.
 *
 * @param props - The file to render.
 * @returns The rendered markdown.
 */
export default function MarkdownFile({ path }: MarkdownFileProps) {
  /** The file's markdown; Next runs builds from `web`. */
  const markdown = readFileSync(resolve(process.cwd(), "..", path), "utf8");

  return <MarkdownContent markdown={markdown} />;
}
