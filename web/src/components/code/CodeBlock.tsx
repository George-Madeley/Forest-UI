"use client";

import { useColorScheme } from "@mui/material/styles";
import { useSyncExternalStore } from "react";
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

/**
 * Nothing to subscribe to: only whether the component has hydrated matters.
 *
 * @returns A no-op unsubscribe.
 */
function subscribeToNothing(): () => void {
  return () => {};
}

export default function CodeBlock(props: SyntaxHighlighterProps) {
  const { colorScheme } = useColorScheme();
  // The scheme isn't known on the server, so render light until hydrated to
  // keep the server and client markup the same.
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );

  return (
    <SyntaxHighlighter
      customStyle={{
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "100%",
        overflowX: "auto",
      }}
      {...props}
      style={hydrated && colorScheme === "dark" ? vscDarkPlus : vs}
    />
  );
}
