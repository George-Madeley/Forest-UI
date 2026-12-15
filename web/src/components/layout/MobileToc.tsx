"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { Breakpoint } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { MouseEvent, useId, useRef, useState } from "react";

import useToc from "~/hooks/useToc";

import { isModifiedClick } from "./Toc";

/**
 * The page's table of contents for screens too narrow for the side one:
 * collapsed at the top of the page, and closed again once a heading is chosen.
 */
interface MobileTocProps {
  /**
   * Width from which the side table of contents shows, hiding this one.
   * @default "md"
   */
  breakpoint?: Breakpoint;
}

export default function MobileToc({ breakpoint = "md" }: MobileTocProps) {
  const { headings, activeId, scrollToHeading } = useToc();
  const [expanded, setExpanded] = useState(false);
  const contentsId = useId();
  // Scrolling while the accordion closes would land short of the heading, as
  // the page above it shrinks.
  const pendingId = useRef<string>(null);

  if (!headings.length) return null;

  const active = headings.find((heading) => heading.id === activeId);

  return (
    <Accordion
      disableGutters
      expanded={expanded}
      onChange={(_, isExpanded) => setExpanded(isExpanded)}
      slotProps={{
        heading: { component: "div" },
        transition: {
          onExited: () => {
            if (pendingId.current) scrollToHeading(pendingId.current);
            pendingId.current = null;
          },
        },
      }}
      sx={{
        display: { xs: "block", [breakpoint]: "none" },
        mb: 3,
        borderRadius: 2,
        "&::before": { display: "none" },
      }}
      variant="outlined"
    >
      <AccordionSummary
        aria-controls={contentsId}
        expandIcon={<ExpandMoreIcon />}
        sx={{ "& .MuiAccordionSummary-content": { minWidth: 0 } }}
      >
        <Typography noWrap sx={{ fontWeight: 600 }} variant="body2">
          On this page
          {active && (
            <Typography
              color="textSecondary"
              component="span"
              sx={{ fontWeight: 400 }}
              variant="inherit"
            >
              {" · "}
              {active.title}
            </Typography>
          )}
        </Typography>
      </AccordionSummary>
      <AccordionDetails id={contentsId} sx={{ pt: 0 }}>
        <Stack aria-label="On this page" component="nav" sx={{ gap: 1 }}>
          {headings.map((heading) => (
            <Link
              aria-current={heading.id === activeId ? "location" : undefined}
              href={`#${heading.id}`}
              key={heading.id}
              onClick={(event: MouseEvent) => {
                if (isModifiedClick(event)) return;
                event.preventDefault();
                pendingId.current = heading.id;
                setExpanded(false);
              }}
              sx={{
                pl: heading.level * 2,
                fontWeight: heading.id === activeId ? 600 : undefined,
              }}
              underline="hover"
              variant="body2"
            >
              {heading.title}
            </Link>
          ))}
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
