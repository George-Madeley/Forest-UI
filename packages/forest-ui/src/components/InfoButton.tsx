"use client";

import { ReactNode, useCallback } from "react";

import InfoIcon from "@mui/icons-material/Info";
import IconButton from "@mui/material/IconButton";

import useNoti from "../hooks/useNoti";
import { NotiContentOptions } from "../contexts/notiContext";

/**
 * Info Button props
 */
interface InfoButtonProps {
  /**
   * The message to display
   */
  info?: ReactNode;
  /**
   * Options for the notification
   */
  options?: NotiContentOptions;
}

/**
 * An info button which fires the given message as an info notification.
 *
 * Relies on the Noti system to displays the message
 *
 * @param props - Info Button props
 */
export default function InfoButton(props: InfoButtonProps) {
  const { addNoti } = useNoti();

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => {
    addNoti(props.info ?? "", { ...props.options, variant: "info" });
  }, [addNoti, props.info, props.options]);

  return (
    <IconButton
      onClick={handleClick}
      sx={props.info ? {} : { visibility: "hidden" }}
      tabIndex={-1}
    >
      <InfoIcon color="info" />
    </IconButton>
  );
}
