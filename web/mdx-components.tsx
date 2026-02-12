import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { MDXComponents } from "mdx/types";
import Image from "next/image";

import Equation from "~/components/Equation";
import SectionHeading from "~/components/layout/SectionHeading";

const components: MDXComponents = {
  // Headings
  h1: () => null,
  h2: ({ children }) => (
    <>
      <Divider
        flexItem
        sx={{
          mt: 3,
          "&:first-child": {
            display: "none",
          },
        }}
      />
      <SectionHeading
        id={
          typeof children === "string"
            ? children.toLowerCase().replace(" ", "-")
            : ""
        }
        level={0}
        sx={{ mt: 4 }}
      >
        {children}
      </SectionHeading>
    </>
  ),
  h3: ({ children }) => (
    <SectionHeading
      id={
        typeof children === "string"
          ? children.toLowerCase().replace(" ", "-")
          : ""
      }
      level={1}
      sx={{ mt: 4 }}
    >
      {children}
    </SectionHeading>
  ),
  h4: ({ children }) => (
    <SectionHeading
      id={
        typeof children === "string"
          ? children.toLowerCase().replace(" ", "-")
          : ""
      }
      level={2}
      sx={{ mt: 3 }}
    >
      {children}
    </SectionHeading>
  ),
  h5: ({ children }) => (
    <SectionHeading
      id={
        typeof children === "string"
          ? children.toLowerCase().replace(" ", "-")
          : ""
      }
      level={3}
    >
      {children}
    </SectionHeading>
  ),
  h6: ({ children }) => (
    <SectionHeading
      id={
        typeof children === "string"
          ? children.toLowerCase().replace(" ", "-")
          : ""
      }
      level={4}
    >
      {children}
    </SectionHeading>
  ),

  // Text
  p: (props) => <Typography paragraph variant="body1" {...props} />,

  // Links
  a: (props) => <Link {...props} />,

  // Horizontal rule
  hr: (props) => <Divider sx={{ my: 2 }} {...props} />,

  // Lists
  ul: (props) => <Box component="ul" sx={{ pl: 2 }} {...props} />,
  ol: (props) => <Box component="ol" sx={{ pl: 2 }} {...props} />,
  li: (props) => <Typography component="li" variant="body1" {...props} />,

  // Blockquote
  blockquote: (props) => (
    <Box
      component="blockquote"
      sx={{
        borderLeft: 4,
        borderColor: "primary.main",
        pl: 2,
        ml: 0,
        fontStyle: "italic",
        color: "text.secondary",
      }}
      {...props}
    />
  ),

  img: (props) => (
    <Stack direction="row" justifyContent="center" sx={{ width: "100%" }}>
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

  pre: (props) => (
    <pre {...props} style={{ overflowX: "auto", maxWidth: "100%" }}>
      {props.children}
    </pre>
  ),

  span: (props) => {
    if (props.className?.includes("katex")) {
      return <Equation {...props} />;
    }
    return <span {...props} />;
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
