import { ProviderContext } from "notistack";
import React, { PropsWithChildren } from "react";

import { Grid, Typography, useMediaQuery, useTheme } from "@mui/material";

import InfoButton from "./InfoButton";

/**
 * Info Label Props
 */
interface InfoLabelProps {
  /**
   * The label of the contained item
   */
  label?: React.ReactNode;
  /**
   * The info message to fire
   */
  info: React.ReactNode;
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
   * Noti options for the info notification
   */
  options?: Parameters<ProviderContext["enqueueSnackbar"]>[1];
  /**
   * Show the label with disabled color scheme
   */
  disabled?: boolean;
  /**
   * Id for the container
   */
  id?: string;
}

/**
 * A container for React components which provides a label and info button for
 * the passed in children.
 *
 * Relies on the Noti system to fire the notification
 */
export default function InfoLabel(props: PropsWithChildren<InfoLabelProps>) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));

  const size: NonNullable<InfoLabelProps["size"]> =
    props.size ?? (isSmall ? "small" : "medium");

  return (
    <Grid
      alignItems="center"
      container
      gap={1}
      id={props.id && props.id + "_label"}
      justifyContent="space-between"
      sx={{ pb: "16px" }}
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
            <Grid size="grow">
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
              >
                {props.label}
              </Typography>
            </Grid>
            <Grid size="auto">
              <InfoButton message={props.info} />
            </Grid>
          </Grid>
          <Grid size={12}>{props.children}</Grid>
        </>
      )}
      {size === "small" && !props.label && (
        <>
          <Grid size="grow">{props.children}</Grid>
          <Grid size="auto">
            <InfoButton message={props.info} />
          </Grid>
        </>
      )}
      {size === "medium" && (
        <>
          {props.label && (
            <Grid size={{ xs: 9, md: 3 }}>
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
              >
                {props.label}
              </Typography>
            </Grid>
          )}
          <Grid size="grow">{props.children}</Grid>
          <Grid size="auto">
            <InfoButton message={props.info} options={props.options} />
          </Grid>
        </>
      )}
      {size === "auto" && (
        <>
          {props.label && (
            <Grid size="grow">
              <Typography
                color={props.disabled ? "textDisabled" : "textPrimary"}
              >
                {props.label}
              </Typography>
            </Grid>
          )}
          <Grid size="grow">{props.children}</Grid>
          <Grid size="auto">
            <InfoButton message={props.info} options={props.options} />
          </Grid>
        </>
      )}
    </Grid>
  );
}
