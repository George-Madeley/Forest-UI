"use client";

import { PropsWithChildren, useCallback } from "react";

import InfoIcon from "@mui/icons-material/Info";
import IconButton from "@mui/material/IconButton";

import useNoti from "../hooks/useNoti";
import InfoLabelStructure, { InfoLabelProps } from "./InfoLabelStructure";

/**
 * An info label that shows a noti message as the info message
 * @requires noti - This component must be a child of the <NotiProvider />
 */
export default function InfoLabelNoti(
  props: PropsWithChildren<InfoLabelProps>
) {
  const { addNoti } = useNoti();

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => {
    addNoti(props.info ?? "", { ...props.slotProps?.noti, variant: "info" });
  }, [addNoti, props.info, props.slotProps?.noti]);

  return (
    <InfoLabelStructure
      {...props}
      infoButton={
        <IconButton
          onClick={handleClick}
          sx={props.info ? {} : { visibility: "hidden" }}
          tabIndex={-1}
        >
          <InfoIcon color="info" />
        </IconButton>
      }
    />
  );
}
