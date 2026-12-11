"use client";

import Typography from "@mui/material/Typography";
import Markdown from "markdown-to-jsx/react";
import { PropsWithChildren } from "react";

import { mdxComponents } from "../../mdx-components";

interface MarkdownContentProps {
  /**
   * The markdown to render.
   */
  markdown: string;
  /**
   * How many heading levels, from `##` down, link from the table of contents.
   * Deeper headings get no anchor, so repeated ones (such as each release's
   * "Features") don't clash.
   * @default 5
   */
  tocDepth?: number;
}

/** Element and Typography variant of each heading level, from `##` down, as in the docs. */
const headings = [
  { component: "h2", variant: "h5" },
  { component: "h3", variant: "h6" },
  { component: "h4", variant: "subtitle1" },
  { component: "h5", variant: "subtitle2" },
  { component: "h6", variant: "subtitle2" },
] as const;

/**
 * Builds a heading with no anchor and no table of contents entry.
 *
 * @param level - The heading's level, `0` for `##`.
 * @returns The heading component.
 */
const plainHeading = (level: number) =>
  function PlainHeading({ children }: PropsWithChildren) {
    return (
      <Typography
        component={headings[level].component}
        sx={{ mt: 4 }}
        variant={headings[level].variant}
      >
        {children}
      </Typography>
    );
  };

/**
 * Renders markdown with the components the MDX docs pages use. Unlike MDX,
 * `<` and `{` in it are plain text.
 *
 * @param props - The markdown.
 * @returns The rendered markdown.
 */
export default function MarkdownContent({
  markdown,
  tocDepth = 5,
}: MarkdownContentProps) {
  /** The components to render the markdown with. */
  const { wrapper, ...components } = mdxComponents;
  /** The components, with plain headings below `tocDepth`. */
  const overrides = {
    ...components,
    ...Object.fromEntries(
      [0, 1, 2, 3, 4]
        .filter((level) => level >= tocDepth)
        .map((level) => [`h${level + 2}`, plainHeading(level)])
    ),
  };

  return <Markdown options={{ overrides, wrapper }}>{markdown}</Markdown>;
}
