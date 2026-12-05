"use client";

import useClipboard from "@forest/ui/hooks/useClipboard";
import CheckIcon from "@mui/icons-material/Check";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { useColorScheme } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import { useSyncExternalStore } from "react";
import {
  PrismLight as SyntaxHighlighter,
  SyntaxHighlighterProps,
} from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import ini from "react-syntax-highlighter/dist/esm/languages/prism/ini";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import yaml from "react-syntax-highlighter/dist/esm/languages/prism/yaml";

import { darkCodeTheme, lightCodeTheme } from "./codeThemes";

// The full Prism build bundles every language. Add a language here before
// using it in a `CodeBlock`, `CodePreview`, or TSDoc code fence.
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("ini", ini);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("ts", typescript);
SyntaxHighlighter.registerLanguage("yaml", yaml);

/**
 * Nothing to subscribe to: only whether the component has hydrated matters.
 *
 * @returns A no-op unsubscribe.
 */
function subscribeToNothing(): () => void {
  return () => {};
}

export default function CodeBlock({
  customStyle,
  ...props
}: SyntaxHighlighterProps) {
  const { colorScheme } = useColorScheme();
  // The scheme isn't known on the server, so render light until hydrated to
  // keep the server and client markup the same.
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );
  const { canCopy, copied, copy } = useClipboard();

  return (
    <Box sx={{ position: "relative" }}>
      <SyntaxHighlighter
        customStyle={{
          borderRadius: "8px",
          padding: "16px",
          maxWidth: "100%",
          overflowX: "auto",
          ...customStyle,
          ...(canCopy && { paddingRight: 48 }),
        }}
        {...props}
        style={
          hydrated && colorScheme === "dark" ? darkCodeTheme : lightCodeTheme
        }
      />
      {canCopy && (
        <Tooltip title={copied ? "Copied" : "Copy code"}>
          <IconButton
            aria-label={copied ? "Copied" : "Copy code"}
            onClick={() => copy(String(props.children).trimEnd())}
            size="small"
            sx={{ position: "absolute", top: 6, right: 6 }}
          >
            {copied ? (
              <CheckIcon color="success" fontSize="small" />
            ) : (
              <ContentCopyIcon fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
