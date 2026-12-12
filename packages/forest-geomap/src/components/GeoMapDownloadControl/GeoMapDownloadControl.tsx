"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import DownloadForOfflineOutlinedIcon from "@mui/icons-material/DownloadForOfflineOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Paper, { PaperProps } from "@mui/material/Paper";
import Popover from "@mui/material/Popover";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { ReactNode, Ref, useEffect, useId, useState } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import useGeoMapOffline from "../../hooks/useGeoMapOffline";
import { GeoMapDownloadProgress } from "../../utils/geoMapOffline";
import { GeoMapBounds } from "../../utils/geoMapTiles";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapDownloadControlClasses, {
  GeoMapDownloadControlClasses,
  geoMapDownloadControlName,
} from "./geoMapDownloadControlClasses";

/**
 * Text of the download control.
 */
export interface GeoMapDownloadControlLabels {
  /** Accessible label of the button. */
  button: string;
  /** Heading of the panel. */
  title: string;
  /** Shown when the layer can't be saved. */
  unsupported: string;
  /** Label of the zoom slider. */
  zoom: string;
  /**
   * Accessible name of the slider's lower thumb.
   * @default "Lowest zoom level"
   */
  minZoom?: string;
  /**
   * Accessible name of the slider's upper thumb.
   * @default "Highest zoom level"
   */
  maxZoom?: string;
  /** Describes how many tiles the current view needs. */
  tiles: (count: number) => string;
  /** Shown when a download would exceed `maxTiles`. */
  tooMany: (max: number) => string;
  /** Describes download progress. */
  progress: (progress: GeoMapDownloadProgress) => string;
  /** Describes how many tiles are saved. */
  saved: (count: number) => string;
  /** Label of the download button. */
  download: string;
  /** Label of the cancel button. */
  cancel: string;
  /** Label of the delete button. */
  delete: string;
}

/**
 * GeoMap Download Control Props. Other props and the ref go to the root
 * `Paper`.
 */
export interface GeoMapDownloadControlProps extends Omit<
  PaperProps,
  "children" | "component" | "ref" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapDownloadControlClasses>;
  /**
   * Name of the layer to save.
   * @default the active base layer
   */
  layer?: string;
  /**
   * Where the control is placed.
   * @default "topright"
   */
  position?: GeoMapControlPosition;
  /**
   * Zoom range selected when the panel first opens.
   * @default [10, 12]
   */
  defaultZoomRange?: [number, number];
  /**
   * Largest number of tiles one download may fetch. Many tile servers,
   * including OpenStreetMap's, forbid bulk downloads; check their usage policy.
   * @default 5000
   */
  maxTiles?: number;
  /**
   * Called when a download finishes or is cancelled.
   */
  onComplete?: (
    result: GeoMapDownloadProgress & {
      /** Whether the download was cancelled. */
      cancelled: boolean;
    }
  ) => void;
  /**
   * Icon of the button.
   * @default <DownloadForOfflineOutlinedIcon />
   */
  icon?: ReactNode;
  /**
   * Replaces the default English text.
   */
  labels?: Partial<GeoMapDownloadControlLabels>;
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

/** Default text. */
const defaultLabels: GeoMapDownloadControlLabels = {
  button: "Save map for offline use",
  title: "Save for offline use",
  unsupported: "This layer can't be saved for offline use.",
  zoom: "Zoom levels",
  minZoom: "Lowest zoom level",
  maxZoom: "Highest zoom level",
  /** Describes how many tiles the current view needs. */
  tiles: (count) =>
    `${count.toLocaleString()} ${count === 1 ? "tile" : "tiles"} for the current view`,
  /** Shown when a download would exceed `maxTiles`. */
  tooMany: (max) =>
    `Too many tiles. Zoom in or choose fewer zoom levels (maximum ${max.toLocaleString()}).`,
  /** Describes download progress. */
  progress: ({ done, skipped, failed, total }) =>
    `${(done + skipped + failed).toLocaleString()} of ${total.toLocaleString()}` +
    (failed ? ` (${failed.toLocaleString()} failed)` : ""),
  /** Describes how many tiles are saved. */
  saved: (count) =>
    `${count.toLocaleString()} ${count === 1 ? "tile" : "tiles"} saved`,
  download: "Download",
  cancel: "Cancel",
  delete: "Delete saved",
};

/** Root slot. */
const GeoMapDownloadControlRoot = styled(Paper, {
  name: geoMapDownloadControlName,
  slot: "Root",
})(({ theme }) => ({
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
}));

/** Panel slot. */
const GeoMapDownloadControlPanel = styled(Box, {
  name: geoMapDownloadControlName,
  slot: "Panel",
})(({ theme }) => ({
  width: 300,
  padding: theme.spacing(2),
}));

/**
 * A button that opens a panel for saving the current view of a layer for
 * offline use, with a zoom range, a tile count, progress, and a way to delete
 * saved tiles. The layer needs its `offline` prop set.
 */
export default function GeoMapDownloadControl(
  inProps: GeoMapDownloadControlProps
) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapDownloadControlProps = useThemeProps({
    props: inProps,
    name: geoMapDownloadControlName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    layer,
    position = "topright",
    defaultZoomRange = [10, 12],
    maxTiles = 5000,
    onComplete,
    icon,
    labels: labelOverrides,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapDownloadControlClasses, classesProp);
  /** Text of the control. */
  const labels = { ...defaultLabels, ...labelOverrides };
  /** Shared map state. */
  const { map } = useGeoMap();
  /** Offline state of the layer. */
  const offline = useGeoMapOffline(layer);
  /** Element the panel is anchored to while open. */
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  /** Id of the panel's title, which labels the panel. */
  const titleId = useId();
  /** Lowest and highest zoom levels of the map, kept in step with it. */
  const [zoomLimits, setZoomLimits] = useState<[number, number]>([0, 18]);

  useEffect(() => {
    if (!map) return;
    /** Reads the map's zoom limits. */
    const update = () => setZoomLimits([map.getMinZoom(), map.getMaxZoom()]);
    update();
    map.on("zoomlevelschange", update);
    return () => {
      map.off("zoomlevelschange", update);
    };
  }, [map]);
  /** Selected zoom range. */
  const [zoomRange, setZoomRange] =
    useState<[number, number]>(defaultZoomRange);
  /** Area to save: the view when the panel opened or the map last moved. */
  const [view, setView] = useState<GeoMapBounds | null>(null);
  /** Reads the current view. */
  const { viewBounds } = offline;

  useEffect(() => {
    if (!map || !anchor) return;
    /** Follows the map's view. */
    const update = () => setView(viewBounds());
    map.on("moveend", update);
    return () => {
      map.off("moveend", update);
    };
  }, [map, anchor, viewBounds]);

  /** Zoom range clamped to the map. */
  const [minZoom, maxZoom] = zoomRange.map((z) =>
    Math.max(zoomLimits[0], Math.min(zoomLimits[1], z))
  );
  /** Tiles needed for the current view. */
  const tileCount = view ? offline.estimate(minZoom, maxZoom, view) : 0;
  /** Whether the download is too large. */
  const tooMany = tileCount > maxTiles;
  /** Download progress, if any. */
  const progress = offline.progress;
  /** Percentage of the download finished. */
  const percent = progress?.total
    ? ((progress.done + progress.skipped + progress.failed) / progress.total) *
      100
    : 0;

  /** Starts the download. */
  const handleDownload = async () => {
    if (!view) return;
    /** The final progress. */
    const result = await offline.download({ minZoom, maxZoom, bounds: view });
    if (result) onComplete?.(result);
  };
  /** Cancels the download. */
  const handleCancel = offline.cancel;
  /** Deletes the layer's saved tiles. */
  const handleDelete = offline.clear;

  return (
    <GeoMapControl position={position}>
      <GeoMapDownloadControlRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        sx={sx}
      >
        <IconButton
          aria-expanded={Boolean(anchor)}
          aria-haspopup="dialog"
          aria-label={labels.button}
          className={classes.button}
          onClick={(event) => {
            setView(viewBounds());
            setAnchor(event.currentTarget);
          }}
        >
          {offline.downloading ? (
            <CircularProgress
              size={24}
              value={percent}
              variant={percent ? "determinate" : "indeterminate"}
            />
          ) : (
            (icon ?? <DownloadForOfflineOutlinedIcon />)
          )}
        </IconButton>
      </GeoMapDownloadControlRoot>
      <Popover
        anchorEl={anchor}
        anchorOrigin={{
          vertical: position.startsWith("bottom") ? "top" : "bottom",
          horizontal: position.endsWith("right") ? "right" : "left",
        }}
        onClose={() => setAnchor(null)}
        open={Boolean(anchor)}
        slotProps={{
          paper: { "aria-labelledby": titleId, role: "dialog" },
        }}
        transformOrigin={{
          vertical: position.startsWith("bottom") ? "bottom" : "top",
          horizontal: position.endsWith("right") ? "right" : "left",
        }}
      >
        <GeoMapDownloadControlPanel className={classes.panel}>
          <Typography gutterBottom id={titleId} variant="subtitle2">
            {labels.title}
            {offline.layer ? `: ${offline.layer.title}` : ""}
          </Typography>
          {!offline.supported ? (
            <Typography color="text.secondary" variant="body2">
              {labels.unsupported}
            </Typography>
          ) : (
            <Stack spacing={1}>
              <Box>
                <Typography color="text.secondary" variant="caption">
                  {labels.zoom}: {minZoom}–{maxZoom}
                </Typography>
                <Slider
                  disabled={offline.downloading}
                  getAriaLabel={(thumb) =>
                    (thumb === 0 ? labels.minZoom : labels.maxZoom) ?? ""
                  }
                  marks
                  max={zoomLimits[1]}
                  min={zoomLimits[0]}
                  onChange={(_, value) =>
                    setZoomRange(value as [number, number])
                  }
                  size="small"
                  value={[minZoom, maxZoom]}
                  valueLabelDisplay="auto"
                />
              </Box>
              <Typography
                color={tooMany ? "error" : "text.primary"}
                role="status"
                variant="body2"
              >
                {tooMany ? labels.tooMany(maxTiles) : labels.tiles(tileCount)}
              </Typography>
              {progress && (
                <Box>
                  <LinearProgress value={percent} variant="determinate" />
                  <Typography
                    color="text.secondary"
                    role="status"
                    variant="caption"
                  >
                    {labels.progress(progress)}
                  </Typography>
                </Box>
              )}
              <Stack direction="row" spacing={1}>
                {offline.downloading ? (
                  <Button
                    onClick={handleCancel}
                    size="small"
                    variant="outlined"
                  >
                    {labels.cancel}
                  </Button>
                ) : (
                  <Button
                    disabled={tooMany || tileCount === 0}
                    onClick={handleDownload}
                    size="small"
                    variant="contained"
                  >
                    {labels.download}
                  </Button>
                )}
                <Button
                  color="error"
                  disabled={offline.downloading || !offline.savedCount}
                  onClick={handleDelete}
                  size="small"
                >
                  {labels.delete}
                </Button>
              </Stack>
              {offline.savedCount !== null && (
                <Typography color="text.secondary" variant="caption">
                  {labels.saved(offline.savedCount)}
                </Typography>
              )}
            </Stack>
          )}
        </GeoMapDownloadControlPanel>
      </Popover>
    </GeoMapControl>
  );
}
