"use client";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Accordion, { AccordionProps } from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { ReactNode } from "react";

import useToggle from "../hooks/useToggle";

/**
 * Expandable Card Props
 */
interface ExpandableCardProps extends ExplicitOmit<
  AccordionProps,
  "title" | "onClick"
> {
  /**
   * The title of the expandable card
   */
  title?: React.ReactNode;
  /**
   * A list of buttons to display to the user next to the expandable button
   */
  buttons?: ReactNode[];
  /**
   * A callback to run when the card is toggled open and close.
   * @param expanded - an optional value to infer if the card is expanded
   */
  onClick?: (expanded?: boolean) => void;
}

/**
 * Expandable Card component
 */
export default function ExpandableCard(props: ExpandableCardProps) {
  /**
   * Toggles the expanded state
   */
  const [expanded, toggleExpanded] = useToggle(false);

  /**
   * Changes the expanded state when the user click the Accordion
   */
  const handleChange = (_: React.SyntheticEvent, isExpanded: boolean) => {
    toggleExpanded(isExpanded);
    if (props.onClick) {
      props.onClick();
    }
  };

  return (
    <Container>
      <Accordion
        disabled={props.disabled}
        expanded={!props.disabled && expanded}
        onChange={handleChange}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Grid
            alignItems="center"
            columnGap={1}
            container
            justifyContent="space-between"
            paddingRight={2}
            sx={{ width: "100%" }}
          >
            <Grid
              size="grow"
              sx={{
                pb: 1.5,
                pt: 1.5,
                textWrap: "nowrap",
                textAlign: "left",
                fontSize: "1.2rem",
                fontWeight: 400,
              }}
            >
              {props.title}
            </Grid>
            {props.buttons &&
              props.buttons.map((button: ReactNode, index: number) => (
                <Grid key={index} size="auto">
                  {button}
                </Grid>
              ))}
          </Grid>
        </AccordionSummary>
        <AccordionDetails>{props.children}</AccordionDetails>
      </Accordion>
    </Container>
  );
}
