import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { MDXComponents } from "mdx/types";

import Equation from "~/components/Equation";

const components: MDXComponents = {
  // Headings
  h1: (props) => <Typography gutterBottom variant="h1" {...props} />,
  h2: (props) => <Typography gutterBottom variant="h2" {...props} />,
  h3: (props) => <Typography gutterBottom variant="h3" {...props} />,
  h4: (props) => <Typography gutterBottom variant="h4" {...props} />,
  h5: (props) => <Typography gutterBottom variant="h5" {...props} />,
  h6: (props) => <Typography gutterBottom variant="subtitle1" {...props} />,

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
      <img {...props} />
    </Stack>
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
