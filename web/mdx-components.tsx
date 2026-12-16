import Alert, { AlertProps } from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import type { MDXComponents } from "mdx/types";
import { defaultMdxComponents } from "mui-markdown";
import Image from "next/image";
import { isValidElement, PropsWithChildren, ReactNode } from "react";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import MarkdownBulletListItem from "~/components/markdown/MarkdownBulletListItem";
import MarkdownEquation from "~/components/markdown/MarkdownEquation";
import TocHeading from "~/components/toc/TocHeading";

/**
 * Anchor id of a heading: its text in lower case, with every run of other
 * characters replaced by a hyphen.
 */
function headingId(children: ReactNode): string {
  return textOf(children)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Text of rendered markdown, e.g. a heading with inline code in it.
 */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return `${node}`;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node))
    return textOf(node.props.children);
  return "";
}

/**
 * Components available to every MDX page without an import. Each one used in
 * a docs page needs a mapping in `packages/forest-ui-claude/scripts/mdxToMarkdown.ts`, which turns
 * the page into the plugin's markdown guide.
 */
export const mdxComponents = {
  ...defaultMdxComponents,
  wrapper: ({ children }) => (
    <Stack
      spacing={2}
      sx={{
        // Matches the spacing of the hand-written pages, which the wrapper's
        // own spacing would otherwise override.
        "& > p:first-of-type": {
          typography: "subtitle1",
          color: "text.primary",
        },
        "& > * + p:first-of-type": { mt: 4 },
      }}
    >
      {children}
    </Stack>
  ),
  p: ({ children }) => <Typography>{children}</Typography>,
  ul: ({ children }) => <List dense>{children}</List>,
  // `li` renders a bullet, which numbered lists swap for the list's numbers.
  ol: ({ children }) => (
    <List
      component="ol"
      dense
      sx={{
        pl: 3,
        listStyleType: "decimal",
        "& > li": { display: "list-item" },
        "& > li > .MuiListItemIcon-root": { display: "none" },
      }}
    >
      {children}
    </List>
  ),
  li: ({ children }) => (
    <MarkdownBulletListItem>
      <Typography component="div">{children}</Typography>
    </MarkdownBulletListItem>
  ),
  table: ({ children }) => (
    <TableContainer>
      <Table>{children}</Table>
    </TableContainer>
  ),
  thead: ({ children }) => <TableHead>{children}</TableHead>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  th: ({ children }) => <TableCell>{children}</TableCell>,
  td: ({ children }) => <TableCell>{children}</TableCell>,
  // Content with no markdown equivalent, such as interactive demos; the
  // plugin's guides leave it out.
  SiteOnly: ({ children }: PropsWithChildren) => <>{children}</>,
  Alert: ({
    title,
    children,
    ...alertProps
  }: AlertProps & { title?: string }) => (
    <Alert
      {...alertProps}
      sx={{ "& p.MuiTypography-root": { color: "inherit", font: "inherit" } }}
    >
      {title && <AlertTitle>{title}</AlertTitle>}
      {children}
    </Alert>
  ),
  // Headings
  h1: () => null,
  h2: ({ children }) => (
    <>
      <Divider
        flexItem
        sx={{
          "&&": { mt: 4, mb: 4 },
          "&:first-child": {
            display: "none",
          },
        }}
      />
      <TocHeading id={headingId(children)} level={0} sx={{ mt: 4 }}>
        {children}
      </TocHeading>
    </>
  ),
  h3: ({ children }) => (
    <TocHeading id={headingId(children)} level={1} sx={{ mt: 4 }}>
      {children}
    </TocHeading>
  ),
  h4: ({ children }) => (
    <TocHeading id={headingId(children)} level={2} sx={{ mt: 3 }}>
      {children}
    </TocHeading>
  ),
  h5: ({ children }) => (
    <TocHeading id={headingId(children)} level={3}>
      {children}
    </TocHeading>
  ),
  h6: ({ children }) => (
    <TocHeading id={headingId(children)} level={4}>
      {children}
    </TocHeading>
  ),

  img: (props) => (
    <Stack direction="row" sx={{ width: "100%", justifyContent: "center" }}>
      <Image
        alt="Not alt"
        height={1000}
        width={1000}
        {...props}
        style={{
          width: "40vw",
          maxWidth: "100%",
          height: "auto",
          objectFit: "contain",
        }}
      />
    </Stack>
  ),
  pre: (props) => {
    // Type guard to check if children is a valid React element with props
    const isCodeElement = (
      child: unknown
    ): child is React.ReactElement<{
      className?: string;
      children?: React.ReactNode;
    }> => {
      return (
        isValidElement(child) &&
        typeof child === "object" &&
        child !== null &&
        "props" in child
      );
    };

    const codeChild = props.children;

    if (isCodeElement(codeChild) && codeChild.props.className) {
      // MDX writes "language-css" and markdown-to-jsx "lang-css".
      const match = codeChild.props.className.match(/lang(?:uage)?-(\w+)/);
      const language = match ? match[1] : "text";

      // Get the actual code content
      const code =
        typeof codeChild.props.children === "string"
          ? codeChild.props.children.trim()
          : "";

      return <CodeBlock language={language}>{code}</CodeBlock>;
    }

    // Fallback for pre blocks without code highlighting
    return (
      <pre {...props} style={{ overflowX: "auto", maxWidth: "100%" }}>
        {props.children}
      </pre>
    );
  },

  // This handles inline code (not in a pre block)
  // The pre component above handles code blocks
  code: (props) => <Code {...props} />,
  span: (props) => {
    if (props.className?.includes("katex")) {
      return <MarkdownEquation {...props} />;
    }
    return <span {...props} />;
  },
} satisfies MDXComponents;

/**
 * Gives MDX pages {@link mdxComponents}.
 *
 * @returns The components.
 */
export function useMDXComponents(): MDXComponents {
  return mdxComponents;
}

/**
 * Headings of an MDX page shown inside another, under a heading of its own:
 * one level down, with ids prefixed so that repeated sections, such as each
 * migration guide's "Breaking changes", don't clash.
 *
 * @param prefix - Prefix of the ids, e.g. `v2-1-0`.
 * @returns Heading components to pass to the page's `components`.
 */
export function nestedHeadings(prefix: string): MDXComponents {
  const heading = (level: number) =>
    function NestedHeading({ children }: PropsWithChildren) {
      return (
        <TocHeading
          id={`${prefix}-${headingId(children)}`}
          level={level}
          sx={{ mt: level < 2 ? 3 : 2 }}
        >
          {children}
        </TocHeading>
      );
    };
  return { h2: heading(1), h3: heading(2), h4: heading(3), h5: heading(4) };
}
