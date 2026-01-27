"use client";

import { ProviderContext } from "notistack";
import React, { PropsWithChildren } from "react";

import { AlertProps } from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import { TooltipProps } from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";

/**
 * HTML/CSS classes to access parts of the `InfoLabel` component
 */
export const infoLabelClasses = {
  /**
   * The root of the `InfoLabel` component
   */
  root: "ForestInfoLabel-root",
  /**
   * The container of the `InfoLabel` label
   */
  label: "ForestInfoLabel-label",
  /**
   * The container of the `InfoLabel` info button
   */
  info: "ForestInfoLabel-info",
  /**
   * The container of the `InfoLabel` child
   */
  child: "ForestInfoLabel-child",
};

/**
 * Info Label Props
 */
export interface InfoLabelProps {
  /**
   * Show the label with disabled color scheme
   */
  disabled?: boolean;
  /**
   * Id for the container
   */
  id?: string;
  /**
   * The info message to fire
   */
  info: React.ReactNode;
  /**
   * The label of the contained item
   */
  label?: React.ReactNode;
  /**
   * Adds a left margin to the label. The margin is multiplied by the given
   * number
   */
  nested?: number;
  /**
   * The size of the container:
   * - small: means the label and info are on the same line allowing the child
   *    component to take up the full-width of the parent. Handy for multi-line
   *    text boxes
   * - medium: mean the label, child, and info are all on the same line
   * - auto: determined by the size of the view port
   */
  size?: "small" | "medium" | "auto";
  /**
   * Props to pass to the different variations of the `InfoLabel`
   */
  slotProps?: {
    /**
     * Props for the alert component. Only used if `variant` is `"alert"`
     */
    alert?: ExplicitOmit<AlertProps, "children" | "severity"> & {
      /**
       * The position to place the alert relative to the info item
       */
      position?: "above" | "below";
    };
    /**
     * Props for the noti system. Only used if `variant` is `"noti"`
     */
    noti?: Parameters<ProviderContext["enqueueSnackbar"]>[1];
    /**
     * Props for the tooltip component. Only used if `variant` is `"tooltip"`
     */
    tooltip?: ExplicitOmit<TooltipProps, "title" | "open" | "children">;
  };
  /**
   * The InfoLabel variant to display:
   * - alert will show an alert component either above or below the info item
   *   containing the info message,
   * - noti will add a `noti` message. This requires the component to be a child
   *   of the `<NotiProvider />`,
   * - tooltip will show a tooltip above the info button containing the info
   *   message
   */
  variant?: "alert" | "noti" | "tooltip";
}

/**
 * Props for the Info Label structure
 */
interface InfoLabelStructureProps extends InfoLabelProps {
  /**
   * THe info button to advertise to the user
   */
  infoButton: React.ReactNode;
}

/**
 * The flexible structure for the InfoLabel component. Adaptable to nesting and
 * various screen sizes
 */
export default function InfoLabelStructure(
  props: PropsWithChildren<InfoLabelStructureProps>
) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));

  const size: NonNullable<InfoLabelProps["size"]> =
    props.size ?? (isSmall ? "small" : "medium");

  const nested = props.nested ?? 0;

  return (
    <Grid
      alignItems="center"
      className={infoLabelClasses.root}
      container
      gap={1}
      id={props.id && props.id + "_label"}
      justifyContent="space-between"
    >
      {size === "small" && props.label && (
        <>
          <Grid
            alignItems="center"
            container
            gap={1}
            justifyContent="space-between"
            size={12}
          >
            <Grid
              className={infoLabelClasses.label}
              size="grow"
              sx={{ ml: 1 * nested }}
            >
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
              >
                {props.label}
              </Typography>
            </Grid>
            <Grid className={infoLabelClasses.info} size="auto">
              {props.infoButton}
            </Grid>
          </Grid>
          <Grid
            className={infoLabelClasses.child}
            size={12}
            sx={{ ml: 1 * nested }}
          >
            {props.children}
          </Grid>
        </>
      )}
      {size === "small" && !props.label && (
        <>
          <Grid
            className={infoLabelClasses.child}
            size="grow"
            sx={{ ml: 1 * nested }}
          >
            {props.children}
          </Grid>
          <Grid className={infoLabelClasses.info} size="auto">
            {props.infoButton}
          </Grid>
        </>
      )}
      {size === "medium" && (
        <>
          {props.label && (
            <Grid
              className={infoLabelClasses.label}
              size={{ xs: 9, md: 3 }}
              sx={{ pl: 1 * nested }}
            >
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
              >
                {props.label}
              </Typography>
            </Grid>
          )}
          <Grid
            className={infoLabelClasses.child}
            size="grow"
            sx={{ pl: props.label ? 0 : 1 * nested }}
          >
            {props.children}
          </Grid>
          <Grid className={infoLabelClasses.info} size="auto">
            {props.infoButton}
          </Grid>
        </>
      )}
      {size === "auto" && (
        <>
          {props.label && (
            <Grid
              className={infoLabelClasses.label}
              size="grow"
              sx={{ pl: 1 * nested }}
            >
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
              >
                {props.label}
              </Typography>
            </Grid>
          )}
          <Grid
            className={infoLabelClasses.child}
            size="grow"
            sx={{ pl: props.label ? 0 : 1 * nested }}
          >
            {props.children}
          </Grid>
          <Grid className={infoLabelClasses.info} size="auto">
            {props.infoButton}
          </Grid>
        </>
      )}
    </Grid>
  );
}
