"use client";

import { PropsWithChildren, useCallback, useState } from "react";

import CancelIcon from "@mui/icons-material/Cancel";
import InfoIcon from "@mui/icons-material/Info";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import InfoLabelStructure, { InfoLabelProps } from "./InfoLabelStructure";

/**
 * An info label that shows a tooltip as the info message
 */
export default function InfoLabelAlert(
  props: PropsWithChildren<InfoLabelProps>
) {
  const [open, setOpen] = useState<boolean>(false);

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => setOpen((prev) => !prev), []);

  return (
    <InfoLabelStructure
      {...props}
      infoButton={
        <Tooltip open={open} title={props.info} {...props.slotProps?.tooltip}>
          <IconButton
            onClick={handleClick}
            sx={props.info ? {} : { visibility: "hidden" }}
            tabIndex={-1}
          >
            {open ? <CancelIcon color="info" /> : <InfoIcon color="info" />}
          </IconButton>
        </Tooltip>
      }
    />
  );
}
