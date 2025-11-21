import { PropsWithChildren, useCallback, useState } from "react";

import CancelIcon from "@mui/icons-material/Cancel";
import InfoIcon from "@mui/icons-material/Info";
import Alert from "@mui/material/Alert";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";

import InfoLabelStructure, { InfoLabelProps } from "./InfoLabelStructure";

/**
 * An info label that shows an alert as the info message
 */
export default function InfoLabelAlert(
  props: PropsWithChildren<InfoLabelProps>
) {
  const [open, setOpen] = useState<boolean>(false);

  const nested = props.nested ?? 0;
  const { position = "above", ...alertProps } = props.slotProps?.alert ?? {
    sx: {},
  };

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => setOpen((prev) => !prev), []);

  return (
    <Stack>
      {position === "above" && (
        <Collapse in={open} sx={{ ml: 1 * nested }}>
          <Alert
            {...alertProps}
            severity="info"
            sx={{ width: "100%", mb: 2, ...alertProps.sx }}
          >
            {props.info}
          </Alert>
        </Collapse>
      )}
      <InfoLabelStructure
        {...props}
        infoButton={
          <IconButton
            onClick={handleClick}
            sx={props.info ? {} : { visibility: "hidden" }}
            tabIndex={-1}
          >
            {open ? <CancelIcon color="info" /> : <InfoIcon color="info" />}
          </IconButton>
        }
      />
      {position === "below" && (
        <Collapse in={open} sx={{ ml: 1 * nested }}>
          <Alert
            {...alertProps}
            severity="info"
            sx={{ width: "100%", mt: 2, ...alertProps.sx }}
          >
            {props.info}
          </Alert>
        </Collapse>
      )}
    </Stack>
  );
}
