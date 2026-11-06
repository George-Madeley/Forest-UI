"use client";

import { useColorScheme } from "@mui/material/styles";
import {
  PrismLight as SyntaxHighlighter,
  SyntaxHighlighterProps,
} from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import {
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";

// The full Prism build bundles every language. Add a language here before
// using it in a `CodeBlock`, `CodePreview`, or TSDoc code fence.
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("ts", typescript);

export default function CodeBlock(props: SyntaxHighlighterProps) {
  const { colorScheme } = useColorScheme();

  return (
    <SyntaxHighlighter
      customStyle={{
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "100%",
        overflowX: "auto",
      }}
      {...props}
      style={colorScheme === "dark" ? vscDarkPlus : vs}
    />
  );
}
