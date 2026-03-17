"use client";

import CancelIcon from "@mui/icons-material/Cancel";
import InfoIcon from "@mui/icons-material/Info";
import Alert, { AlertProps } from "@mui/material/Alert";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import { styled, useTheme, useThemeProps } from "@mui/material/styles";
import Tooltip, { TooltipProps } from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import { ProviderContext } from "notistack";
import React, {
  forwardRef,
  PropsWithChildren,
  useCallback,
  useState,
} from "react";

import useNoti from "../../hooks/useNoti";
import infoLabelClasses, {
  InfoLabelClassKey,
  infoLabelName,
} from "./infoLabelClasses";

/**
 * Info Label Props
 */
export interface InfoLabelProps {
  /**
   * Show the label with disabled color scheme
   */
  disabled?: boolean;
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
   * - undefined: determined by the size of the view port
   */
  size?: "small" | "medium";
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
 * A container for React components which provides a label and info button for
 * the passed in children.
 *
 * Relies on the Noti system to fire the notification
 */
const InfoLabel = forwardRef<HTMLDivElement, PropsWithChildren<InfoLabelProps>>(
  function InfoLabel(inProps, ref) {
    const props = useThemeProps({ props: inProps, name: infoLabelName });
    const variant = props.variant ?? "alert";

    switch (variant) {
      case "alert":
        return <AlertWrapper ref={ref} {...props} />;
      case "noti":
        return <NotiWrapper ref={ref} {...props} />;
      case "tooltip":
        return <TooltipWrapper ref={ref} {...props} />;
    }
  }
);

export default InfoLabel;

/* ========================================================================== */
/*                                   STYLED                                   */
/* ========================================================================== */

/**
 * The owner state values to pass to the styled components
 */
interface InfoLabelOwnerState {
  /**
   * The disabled prop from the `InfoLabel` prop
   */
  disabled?: boolean;
  /**
   * The nested prop from the `InfoLabel` prop
   */
  nested?: number;
  /**
   * False if `info` is set to `null`
   */
  hasInfo?: boolean;
  /**
   * The position to place the alert relative to the info item
   */
  position?: NonNullable<
    NonNullable<InfoLabelLayoutProps["slotProps"]>["alert"]
  >["position"];
}

/**
 * The stack wrapped around the Alert variant
 */
const InfoLabelStack = styled(Stack, {
  name: infoLabelName,
  slot: "stack" satisfies InfoLabelClassKey,
})(() => ({}));

/**
 * The alert for the alert variant
 */
const InfoLabelAlert = styled(Alert, {
  name: infoLabelName,
  slot: "alert" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState }) => ({
  width: "100%",
  ...(ownerState.position === "below"
    ? {
        marginTop: "0.3rem",
      }
    : {
        marginBottom: "0.3rem",
      }),
}));

/**
 * THe info label root component
 */
const InfoLabelRoot = styled(Grid, {
  name: infoLabelName,
  slot: "root" satisfies InfoLabelClassKey,
})(() => ({
  alignItems: "center",
  gap: 1,
  justifyContent: "space-between",
}));

/**
 * Info label text
 */
const InfoLabelText = styled(Grid, {
  name: infoLabelName,
  slot: "label" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState, theme }) => ({
  paddingLeft: theme.spacing(ownerState.nested ?? 0),
  color: ownerState.disabled
    ? theme.palette.text.disabled
    : theme.palette.text.primary,
}));

/**
 * Info label button container
 */
const InfoLabelButtonContainer = styled(Grid, {
  name: infoLabelName,
  slot: "info" satisfies InfoLabelClassKey,
})(() => ({}));

/**
 * The info label icon button
 */
const InfoLabelIconButton = styled(IconButton, {
  name: infoLabelName,
  slot: "button" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState }) => ({
  visibility: ownerState.hasInfo ? "visible" : "hidden",
}));

/**
 * Info label child container
 */
const InfoLabelChild = styled(Grid, {
  name: infoLabelName,
  slot: "child" satisfies InfoLabelClassKey,
})<{ ownerState: InfoLabelOwnerState }>(({ ownerState, theme }) => ({
  paddingLeft: theme.spacing(ownerState.nested ?? 0),
}));

/* ========================================================================== */
/*                                   WRAPPER                                  */
/* ========================================================================== */

/**
 * An info label that shows a noti message as the info message
 * @requires noti - This component must be a child of the <NotiProvider />
 */
const NotiWrapper = forwardRef<
  HTMLDivElement,
  PropsWithChildren<InfoLabelProps>
>(function NotiWrapper(props, ref) {
  const { addNoti } = useNoti();

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => {
    addNoti(props.info ?? "", { ...props.slotProps?.noti, variant: "info" });
  }, [addNoti, props.info, props.slotProps?.noti]);

  return (
    <InfoLabelLayout
      ref={ref}
      {...props}
      infoButton={
        <InfoLabelIconButton
          onClick={handleClick}
          ownerState={{ hasInfo: !!props.info }}
          tabIndex={-1}
        >
          <InfoIcon color="info" />
        </InfoLabelIconButton>
      }
    />
  );
});

/**
 * An info label that shows an alert as the info message
 */
const AlertWrapper = forwardRef<
  HTMLDivElement,
  PropsWithChildren<InfoLabelProps>
>(function AlertWrapper(props, ref) {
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
    <InfoLabelStack
      direction={position === "above" ? "column" : "column-reverse"}
    >
      <Collapse in={open} sx={{ ml: nested }}>
        <InfoLabelAlert
          {...alertProps}
          ownerState={{ position }}
          severity="info"
        >
          {props.info}
        </InfoLabelAlert>
      </Collapse>
      <InfoLabelLayout
        ref={ref}
        {...props}
        infoButton={
          <InfoLabelIconButton
            onClick={handleClick}
            ownerState={{ hasInfo: !!props.info }}
            tabIndex={-1}
          >
            {open ? <CancelIcon color="info" /> : <InfoIcon color="info" />}
          </InfoLabelIconButton>
        }
      />
    </InfoLabelStack>
  );
});

/**
 * An info label that shows a tooltip as the info message
 */
const TooltipWrapper = forwardRef<
  HTMLDivElement,
  PropsWithChildren<InfoLabelProps>
>(function TooltipWrapper(props, ref) {
  const [open, setOpen] = useState<boolean>(false);

  /**
   * Add info notification when clicking notification button
   */
  const handleClick = useCallback(() => setOpen((prev) => !prev), []);

  return (
    <InfoLabelLayout
      ref={ref}
      {...props}
      infoButton={
        <Tooltip open={open} title={props.info} {...props.slotProps?.tooltip}>
          <InfoLabelIconButton
            onClick={handleClick}
            ownerState={{ hasInfo: !!props.info }}
            tabIndex={-1}
          >
            {open ? <CancelIcon color="info" /> : <InfoIcon color="info" />}
          </InfoLabelIconButton>
        </Tooltip>
      }
    />
  );
});

/* ========================================================================== */
/*                                   LAYOUT                                   */
/* ========================================================================== */

/**
 * Props for the Info Label structure
 */
interface InfoLabelLayoutProps extends InfoLabelProps {
  /**
   * THe info button to advertise to the user
   */
  infoButton: React.ReactNode;
}

/**
 * The flexible structure for the InfoLabel component. Adaptable to nesting and
 * various screen sizes
 */
const InfoLabelLayout = forwardRef<
  HTMLDivElement,
  PropsWithChildren<InfoLabelLayoutProps>
>(function InfoLabelLayout(props, ref) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));

  const size: NonNullable<InfoLabelProps["size"]> =
    props.size ?? (isSmall ? "small" : "medium");

  const nested = props.nested ?? 0;

  return (
    <InfoLabelRoot
      className={[
        size === "small" ? infoLabelClasses.small : infoLabelClasses.medium,
        props.disabled ? infoLabelClasses.disabled : "",
      ].join(" ")}
      container
      ref={ref}
    >
      {size === "small" && props.label && (
        <>
          <InfoLabelRoot container size={12}>
            <InfoLabelText
              ownerState={{ disabled: props.disabled, nested }}
              size="grow"
            >
              {props.label}
            </InfoLabelText>
            {props.info && (
              <InfoLabelButtonContainer size="auto">
                {props.infoButton}
              </InfoLabelButtonContainer>
            )}
          </InfoLabelRoot>
          <InfoLabelChild ownerState={{ nested }} size={12}>
            {props.children}
          </InfoLabelChild>
        </>
      )}
      {size === "small" && !props.label && (
        <>
          <InfoLabelChild ownerState={{ nested }} size="grow">
            {props.children}
          </InfoLabelChild>
          {props.info && (
            <InfoLabelButtonContainer size="auto">
              {props.infoButton}
            </InfoLabelButtonContainer>
          )}
        </>
      )}
      {size === "medium" && (
        <>
          {props.label && (
            <InfoLabelText
              ownerState={{ disabled: props.disabled, nested }}
              size={{ xs: 9, md: 3 }}
            >
              {props.label}
            </InfoLabelText>
          )}
          <InfoLabelChild
            ownerState={{ nested: props.label ? 0 : nested }}
            size="grow"
          >
            {props.children}
          </InfoLabelChild>
          {props.info && (
            <InfoLabelButtonContainer size="auto">
              {props.infoButton}
            </InfoLabelButtonContainer>
          )}
        </>
      )}
    </InfoLabelRoot>
  );
});
