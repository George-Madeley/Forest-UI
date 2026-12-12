"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import PentagonOutlinedIcon from "@mui/icons-material/PentagonOutlined";
import PolylineIcon from "@mui/icons-material/Polyline";
import RectangleOutlinedIcon from "@mui/icons-material/RectangleOutlined";
import RemoveCircleOutlinedIcon from "@mui/icons-material/RemoveCircleOutlined";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Paper, { PaperProps } from "@mui/material/Paper";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Tooltip from "@mui/material/Tooltip";
import { ReactNode, Ref } from "react";

import { GeoMapDrawMode } from "../../contexts/geoMapContext";
import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, {
  GeoMapControlOrientation,
  GeoMapControlPosition,
  getControlTooltipPlacement,
} from "../GeoMapControl";
import geoMapDrawControlClasses, {
  GeoMapDrawControlClasses,
  geoMapDrawControlName,
} from "./geoMapDrawControlClasses";

/**
 * Labels of the draw control's buttons.
 */
export interface GeoMapDrawControlLabels {
  /** Label of the circle tool. */
  circle: string;
  /** Label of the polygon tool. */
  polygon: string;
  /** Label of the rectangle tool. */
  rectangle: string;
  /** Label of the polyline tool. */
  polyline: string;
  /** Label of the delete vertex button. */
  deleteVertex: string;
  /** Label of the clear button. */
  clear: string;
}

/**
 * GeoMap Draw Control Props. Other props and the ref go to the root `Paper`.
 */
export interface GeoMapDrawControlProps extends Omit<
  PaperProps,
  "children" | "component" | "ref" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapDrawControlClasses>;
  /**
   * Drawing tools to offer, in order.
   * @default ["circle", "polygon"]
   */
  modes?: GeoMapDrawMode[];
  /**
   * Where the control is placed.
   * @default "topleft"
   */
  position?: GeoMapControlPosition;
  /**
   * Layout direction of the buttons.
   * @default "vertical"
   */
  orientation?: GeoMapControlOrientation;
  /**
   * Whether to show a button that deletes the selected vertex of an editable
   * shape.
   * @default true
   */
  showDeleteVertex?: boolean;
  /**
   * Called by the clear button. The button is only shown when this is set.
   */
  onClear?: () => void;
  /**
   * Replaces the default English button labels.
   */
  labels?: Partial<GeoMapDrawControlLabels>;
  /**
   * Replaces the default icons of the drawing tools.
   */
  icons?: Partial<Record<GeoMapDrawMode, ReactNode>>;
  /**
   * Disables every button.
   * @default false
   */
  disabled?: boolean;
  /**
   * Class name applied to the root element.
   */
  className?: string;
  /**
   * System prop for styling the root element.
   */
  sx?: SxProps<Theme>;
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
}

/** Default button labels. */
const defaultLabels: GeoMapDrawControlLabels = {
  circle: "Draw circle",
  polygon: "Draw polygon",
  rectangle: "Draw rectangle",
  polyline: "Draw line",
  deleteVertex: "Delete selected point",
  clear: "Clear shapes",
};

/** Default tool icons. */
const defaultIcons: Record<GeoMapDrawMode, ReactNode> = {
  circle: <CircleOutlinedIcon />,
  polygon: <PentagonOutlinedIcon />,
  rectangle: <RectangleOutlinedIcon />,
  polyline: <PolylineIcon />,
};

/** Root slot. */
const GeoMapDrawControlRoot = styled(Paper, {
  name: geoMapDrawControlName,
  slot: "Root",
})<{ ownerState: { orientation: GeoMapControlOrientation } }>(
  ({ theme, ownerState }) => ({
    display: "flex",
    flexDirection: ownerState.orientation === "horizontal" ? "row" : "column",
    borderRadius: (theme.vars ?? theme).shape.borderRadius,
    "& .MuiToggleButton-root": {
      border: "none",
    },
  })
);

/**
 * Buttons that choose the drawing tool used by `GeoMapDraw`, plus optional
 * buttons that delete the selected vertex and clear all shapes.
 */
export default function GeoMapDrawControl(inProps: GeoMapDrawControlProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapDrawControlProps = useThemeProps({
    props: inProps,
    name: geoMapDrawControlName,
  });
  /** Shared map state. */
  const { map, drawMode, setDrawMode, selectedVertex, deleteSelectedVertex } =
    useGeoMap();
  /** Props this component handles; `rootProps` go to the root. */
  const {
    modes = ["circle", "polygon"],
    position = "topleft",
    orientation = "vertical",
    showDeleteVertex = true,
    onClear,
    disabled,
    labels: labelOverrides,
    icons: iconOverrides,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapDrawControlClasses, classesProp);
  /** Button labels. */
  const labels = { ...defaultLabels, ...labelOverrides };
  /** Tool icons. */
  const icons = { ...defaultIcons, ...iconOverrides };
  /** Side the button tooltips open on. */
  const tooltipPlacement = getControlTooltipPlacement(position, orientation);
  /** Stretches the extra buttons across the control. */
  const buttonSx = {
    borderRadius: 0,
    ...(orientation === "horizontal" ? { height: "100%" } : { width: "100%" }),
  };

  return (
    <GeoMapControl position={position}>
      <GeoMapDrawControlRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        ownerState={{ orientation }}
        sx={sx}
      >
        <ToggleButtonGroup
          disabled={disabled}
          exclusive
          onChange={(_, mode: GeoMapDrawMode | null) => {
            setDrawMode(mode);
            // The drawing keys work while the map has focus.
            if (mode) map?.getContainer().focus();
          }}
          orientation={orientation}
          size="small"
          value={drawMode}
        >
          {modes.map((mode) => (
            <ToggleButton
              aria-label={labels[mode]}
              className={classes.button}
              key={mode}
              value={mode}
            >
              <Tooltip placement={tooltipPlacement} title={labels[mode]}>
                <span style={{ display: "flex" }}>{icons[mode]}</span>
              </Tooltip>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        {(showDeleteVertex || onClear) && (
          <Divider
            flexItem
            orientation={
              orientation === "horizontal" ? "vertical" : "horizontal"
            }
          />
        )}
        {showDeleteVertex && (
          <Tooltip placement={tooltipPlacement} title={labels.deleteVertex}>
            <span>
              <IconButton
                aria-label={labels.deleteVertex}
                className={classes.deleteVertex}
                disabled={disabled || !selectedVertex}
                onClick={deleteSelectedVertex}
                size="small"
                sx={buttonSx}
              >
                <RemoveCircleOutlinedIcon />
              </IconButton>
            </span>
          </Tooltip>
        )}
        {onClear && (
          <Tooltip placement={tooltipPlacement} title={labels.clear}>
            <span>
              <IconButton
                aria-label={labels.clear}
                className={classes.clear}
                disabled={disabled}
                onClick={onClear}
                size="small"
                sx={buttonSx}
              >
                <DeleteOutlinedIcon />
              </IconButton>
            </span>
          </Tooltip>
        )}
      </GeoMapDrawControlRoot>
    </GeoMapControl>
  );
}
