"use client";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LightModeIcon from "@mui/icons-material/LightMode";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { PaletteMode } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { PropsWithChildren, ReactNode, useId, useState } from "react";
import { SyntaxHighlighterProps } from "react-syntax-highlighter";

import CodeBlock from "./CodeBlock";

interface CodePreviewSlotProps {
  syntaxHighlighter?: Omit<SyntaxHighlighterProps, "children">;
}

export interface CodePreviewProps extends PropsWithChildren {
  code: string;
  language: string;
  defaultExpanded?: boolean;
  slotProps?: CodePreviewSlotProps;
}

export default function CodePreview(props: CodePreviewProps) {
  const { code, children, defaultExpanded = false } = props;

  const [mode, setMode] = useState<PaletteMode>("dark");
  const codeId = useId();

  const handleClick = () => {
    switch (mode) {
      case "dark":
        setMode("light");
        break;
      case "light":
        setMode("dark");
        break;
    }
  };

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }} variant="outlined">
      {children && (
        <>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 1.5,
              py: 1,
              borderBottom: 1,
              borderColor: "divider",
            }}
          >
            <Typography color="text.secondary" variant="body2">
              Preview
            </Typography>
            <IconButton
              aria-label={`Preview in ${mode === "dark" ? "light" : "dark"} mode`}
              onClick={handleClick}
            >
              {
                (
                  {
                    dark: <LightModeIcon />,
                    light: <DarkModeIcon />,
                  } satisfies Record<typeof mode, ReactNode>
                )[mode]
              }
            </IconButton>
          </Box>
          <Box
            sx={{
              width: "100%",
              minHeight: "200px",
              maxHeight: "800px",
              p: 4,
              display: "flex",
              alignItems: "safe center",
              justifyContent: "safe center",
              position: "relative",
              overflow: "auto",
              bgcolor: "background.default",
            }}
          >
            {children}
          </Box>
        </>
      )}
      <Accordion
        defaultExpanded={defaultExpanded}
        disableGutters
        elevation={0}
        slotProps={{ heading: { component: "div" } }}
        sx={{
          borderTop: 1,
          borderColor: "divider",
          "&::before": { display: "none" },
        }}
      >
        <AccordionSummary
          aria-controls={codeId}
          expandIcon={<ExpandMoreIcon />}
        >
          <Chip label="Show Code" />
        </AccordionSummary>
        <AccordionDetails
          id={codeId}
          sx={{
            p: 0,
          }}
        >
          <CodeBlock
            customStyle={{
              padding: "16px",
              maxWidth: "100%",
              overflowX: "auto",
              margin: 0,
            }}
            language={props.language}
          >
            {code}
          </CodeBlock>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}
