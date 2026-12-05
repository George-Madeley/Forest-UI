"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useId, useState } from "react";

import useToc from "~/hooks/useToc";

/**
 * The page's table of contents for screens too narrow for the side one:
 * collapsed at the top of the page, and closed again once a heading is chosen.
 */
export default function MobileToc() {
  const { headings } = useToc();
  const [expanded, setExpanded] = useState(false);
  const contentsId = useId();

  if (!headings.length) return null;

  return (
    <Accordion
      disableGutters
      expanded={expanded}
      onChange={(_, isExpanded) => setExpanded(isExpanded)}
      slotProps={{ heading: { component: "div" } }}
      sx={{
        display: { xs: "block", md: "none" },
        mb: 3,
        borderRadius: 2,
        "&::before": { display: "none" },
      }}
      variant="outlined"
    >
      <AccordionSummary
        aria-controls={contentsId}
        expandIcon={<ExpandMoreIcon />}
      >
        <Typography sx={{ fontWeight: 600 }} variant="body2">
          On this page
        </Typography>
      </AccordionSummary>
      <AccordionDetails id={contentsId} sx={{ pt: 0 }}>
        <Stack aria-label="On this page" component="nav" sx={{ gap: 1 }}>
          {headings.map((heading) => (
            <Link
              href={`#${heading.id}`}
              key={heading.id}
              onClick={() => setExpanded(false)}
              sx={{ pl: heading.level * 2 }}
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
