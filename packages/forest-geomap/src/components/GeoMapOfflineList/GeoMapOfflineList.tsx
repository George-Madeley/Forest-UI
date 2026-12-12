"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import { formatBytes } from "@forest/ui/utils/numbers";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { HTMLAttributes, Ref, useContext, useEffect, useState } from "react";

import geoMapContext from "../../contexts/geoMapContext";
import {
  deleteLayerTiles,
  estimateStorage,
  GeoMapStoredLayer,
  listStoredLayers,
  subscribeTiles,
} from "../../utils/geoMapTileStore";
import geoMapOfflineListClasses, {
  GeoMapOfflineListClasses,
  geoMapOfflineListName,
} from "./geoMapOfflineListClasses";

/**
 * Text of the offline list.
 */
export interface GeoMapOfflineListLabels {
  /** Shown when nothing is saved. */
  empty: string;
  /** Describes a saved layer; `size` is formatted in binary units, e.g. `"1.5 MiB"`. */
  details: (layer: GeoMapStoredLayer, size: string) => string;
  /** Describes storage usage; both sizes are formatted like `details`'s. */
  storage: (usage: string, quota: string) => string;
  /** Accessible label of a delete button. */
  delete: (title: string) => string;
}

/**
 * GeoMap Offline List Props. Other props and the ref go to the root element.
 */
export interface GeoMapOfflineListProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapOfflineListClasses>;
  /**
   * Whether to show how much browser storage is used.
   * @default true
   */
  showStorage?: boolean;
  /**
   * Replaces the default English text.
   */
  labels?: Partial<GeoMapOfflineListLabels>;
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
const defaultLabels: GeoMapOfflineListLabels = {
  empty: "No maps saved for offline use.",
  /** Describes a saved layer. */
  details: (layer, size) =>
    `${layer.count.toLocaleString()} ${layer.count === 1 ? "tile" : "tiles"} · ${size} · zoom ${layer.minZoom}–${layer.maxZoom}`,
  /** Describes storage usage. */
  storage: (usage, quota) => `Using ${usage} of ${quota} browser storage`,
  /** Accessible label of a delete button. */
  delete: (title) => `Delete ${title}`,
};

/** Root slot. */
const GeoMapOfflineListRoot = styled("div", {
  name: geoMapOfflineListName,
  slot: "Root",
})({});

/** Minimum time between refreshes of the list, in milliseconds. */
const refreshInterval = 2000;

/**
 * Lists the layers saved for offline use, with their size and a delete
 * button. Can be rendered anywhere; inside a `GeoMapProvider` it shows layer
 * titles instead of names.
 */
export default function GeoMapOfflineList(inProps: GeoMapOfflineListProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapOfflineListProps = useThemeProps({
    props: inProps,
    name: geoMapOfflineListName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    showStorage = true,
    labels: labelOverrides,
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapOfflineListClasses, classesProp);
  /** Text of the list. */
  const labels = { ...defaultLabels, ...labelOverrides };
  /** Registered layers, for their titles. */
  const registered = useContext(geoMapContext)?.layers ?? [];
  /** Saved layers. */
  const [stored, setStored] = useState<GeoMapStoredLayer[] | null>(null);
  /** Storage usage and quota. */
  const [storage, setStorage] = useState<{
    usage: number;
    quota: number;
  } | null>(null);

  useEffect(() => {
    /** Whether the effect is still current. */
    let current = true;
    /** Whether a refresh is reading the store. */
    let running = false;
    /** Whether the store changed during the running refresh. */
    let pending = false;
    /** When the last refresh started. */
    let lastRun = 0;
    /** Scheduled refresh. */
    let timer: ReturnType<typeof setTimeout> | null = null;

    // Reading every tile is slow, and downloads change the store several times
    // a second, so refreshes run one at a time and at most every few seconds.
    /** Re-reads the saved layers and storage usage. */
    const run = async () => {
      if (running) {
        pending = true;
        return;
      }
      running = true;
      lastRun = Date.now();
      /** The saved layers and storage estimate. */
      const [layers, estimate] = await Promise.allSettled([
        listStoredLayers(),
        estimateStorage(),
      ]);
      running = false;
      if (!current) return;
      setStored(layers.status === "fulfilled" ? layers.value : []);
      setStorage(estimate.status === "fulfilled" ? estimate.value : null);
      if (pending) {
        pending = false;
        schedule();
      }
    };
    /** Refreshes now, or once the minimum interval has passed. */
    const schedule = () => {
      if (timer !== null) return;
      timer = setTimeout(
        () => {
          timer = null;
          run();
        },
        Math.max(0, lastRun + refreshInterval - Date.now())
      );
    };

    run();
    /** Stops listening for changes. */
    const unsubscribe = subscribeTiles(schedule);
    return () => {
      current = false;
      if (timer !== null) clearTimeout(timer);
      unsubscribe();
    };
  }, []);

  return (
    <GeoMapOfflineListRoot
      {...rootProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      sx={sx}
    >
      {stored?.length === 0 && (
        <Typography
          className={classes.empty}
          color="text.secondary"
          variant="body2"
        >
          {labels.empty}
        </Typography>
      )}
      {stored && stored.length > 0 && (
        <List dense disablePadding>
          {stored.map((layer) => {
            /** Title of the layer, if it is registered. */
            const title =
              registered.find((l) => l.name === layer.layer)?.title ??
              layer.layer;
            return (
              <ListItem
                className={classes.item}
                disableGutters
                key={layer.layer}
                secondaryAction={
                  <IconButton
                    aria-label={labels.delete(title)}
                    edge="end"
                    onClick={() => deleteLayerTiles(layer.layer)}
                  >
                    <DeleteOutlinedIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={title}
                  secondary={labels.details(
                    layer,
                    formatBytes(layer.size, { binary: true })
                  )}
                />
              </ListItem>
            );
          })}
        </List>
      )}
      {showStorage && storage && (
        <Typography
          className={classes.storage}
          color="text.secondary"
          variant="caption"
        >
          {labels.storage(
            formatBytes(storage.usage, { binary: true }),
            formatBytes(storage.quota, { binary: true })
          )}
        </Typography>
      )}
    </GeoMapOfflineListRoot>
  );
}
