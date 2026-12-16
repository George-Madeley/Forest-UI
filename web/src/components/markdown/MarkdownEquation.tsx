"use client";

import Box, { BoxProps } from "@mui/material/Box";
import { useEffect, useRef, useState } from "react";

export default function MarkdownEquation(props: BoxProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (ref.current) {
      const parent = ref.current.parentElement;
      if (parent) {
        // Count non-whitespace text nodes and element siblings
        const siblings = Array.from(parent.childNodes).filter(
          (node) =>
            node !== ref.current &&
            (node.nodeType === Node.ELEMENT_NODE ||
              (node.nodeType === Node.TEXT_NODE &&
                node.textContent?.trim() !== ""))
        );
        setIsStandalone(siblings.length === 0);
      }
    }
  }, []);

  return (
    <Box
      component="span"
      ref={ref}
      sx={{
        display: isStandalone ? "block" : "inline-block",
        width: isStandalone ? "100%" : "auto",
        textAlign: isStandalone ? "center" : "inherit",
        verticalAlign: "middle",
      }}
      {...props}
    />
  );
}
