"use client";

import { useColorScheme } from "@mui/material/styles";
import {
  Prism as SyntaxHighlighter,
  SyntaxHighlighterProps,
} from "react-syntax-highlighter";
import {
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock(props: SyntaxHighlighterProps) {
  const { colorScheme } = useColorScheme();

  return (
    <SyntaxHighlighter
      {...props}
      customStyle={{
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "100%",
        overflowX: "auto",
      }}
      style={colorScheme === "dark" ? vscDarkPlus : vs}
    />
  );
}
