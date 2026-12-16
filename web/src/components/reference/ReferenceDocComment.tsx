import Stack from "@mui/material/Stack";
import Typography, { TypographyProps } from "@mui/material/Typography";

import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";

interface ReferenceDocCommentProps {
  text: string;
  variant?: TypographyProps["variant"];
}

/**
 * Renders generated TSDoc text: paragraphs, `` `code` `` spans, and fenced
 * code blocks.
 */
export default function ReferenceDocComment(props: ReferenceDocCommentProps) {
  if (!props.text) return null;

  return (
    <Stack spacing={1}>
      {props.text
        .split(/(```\w*\n[\s\S]*?```)/)
        .flatMap((block, blockIndex) => {
          const fence = /^```(\w*)\n([\s\S]*?)```$/.exec(block);
          if (fence)
            return (
              <CodeBlock key={blockIndex} language={fence[1] || "tsx"}>
                {fence[2].trimEnd()}
              </CodeBlock>
            );

          return block
            .split(/\n{2,}/)
            .filter((paragraph) => paragraph.trim())
            .map((paragraph, paragraphIndex) => (
              <Typography
                key={`${blockIndex}-${paragraphIndex}`}
                variant={props.variant ?? "body2"}
              >
                {paragraph
                  .split("`")
                  .map((part, index) =>
                    index % 2 ? <Code key={index}>{part}</Code> : part
                  )}
              </Typography>
            ));
        })}
    </Stack>
  );
}
