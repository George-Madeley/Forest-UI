import { readFileSync } from "fs";
import { resolve } from "path";

import MarkdownContent from "./MarkdownContent";

interface MarkdownFileProps {
  /**
   * Path of the markdown file, relative to the repository root.
   */
  path: string;
  /**
   * How many heading levels, from `##` down, link from the table of contents.
   * @default 5
   */
  tocDepth?: number;
  /**
   * Changes the markdown before it is rendered.
   * @param markdown - The file's markdown.
   * @returns The markdown to render.
   */
  transform?: (markdown: string) => string;
}

/**
 * Renders a markdown file from the repository, read when the page is built,
 * so generated files such as the changelog can't break the build the way an
 * MDX import of them could.
 *
 * @param props - The file to render.
 * @returns The rendered markdown.
 */
export default function MarkdownFile({
  path,
  tocDepth,
  transform = (markdown) => markdown,
}: MarkdownFileProps) {
  /** The file's markdown; Next runs builds from `web`. */
  const markdown = readFileSync(resolve(process.cwd(), "..", path), "utf8");

  return <MarkdownContent markdown={transform(markdown)} tocDepth={tocDepth} />;
}
