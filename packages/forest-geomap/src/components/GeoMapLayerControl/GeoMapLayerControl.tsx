"use client";

import { mergeClasses } from "@forest/ui/utils/classes";
import LayersIcon from "@mui/icons-material/Layers";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Paper, { PaperProps } from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ReactNode, Ref, useId, useState } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapLayerControlClasses, {
  GeoMapLayerControlClasses,
  geoMapLayerControlName,
} from "./geoMapLayerControlClasses";

/**
 * GeoMap Layer Control Props. Other props and the ref go to the root `Paper`;
 * `aria-label` labels the button.
 */
export interface GeoMapLayerControlProps extends Omit<
  PaperProps,
  "children" | "component" | "ref" | "aria-label" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<GeoMapLayerControlClasses>;
  /**
   * Where the control is placed.
   * @default "topright"
   */
  position?: GeoMapControlPosition;
  /**
   * Icon of the button that opens the menu.
   * @default <LayersIcon />
   */
  icon?: ReactNode;
  /**
   * Heading of the base layer section, which also names it for assistive
   * technology.
   * @default "Base layers"
   */
  baseLayersLabel?: ReactNode;
  /**
   * Heading of the overlay section, which also names it for assistive
   * technology.
   * @default "Overlays"
   */
  overlaysLabel?: ReactNode;
  /**
   * Accessible label of the button.
   * @default "Layers"
   */
  "aria-label"?: string;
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

/** Root slot. */
const GeoMapLayerControlRoot = styled(Paper, {
  name: geoMapLayerControlName,
  slot: "Root",
})(({ theme }) => ({
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
}));

/**
 * A menu for switching the base layer and toggling overlays. Lists every layer
 * registered with the provider.
 */
export default function GeoMapLayerControl(inProps: GeoMapLayerControlProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapLayerControlProps = useThemeProps({
    props: inProps,
    name: geoMapLayerControlName,
  });
  /** Props this component handles; `rootProps` go to the root. */
  const {
    position,
    icon,
    baseLayersLabel = "Base layers",
    overlaysLabel = "Overlays",
    "aria-label": ariaLabel = "Layers",
    className,
    classes: classesProp,
    sx,
    ...rootProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(geoMapLayerControlClasses, classesProp);
  /** Shared map state. */
  const { layers, baseLayer, setBaseLayer } = useGeoMap();
  /** Element the menu is anchored to while open. */
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  /** Id of the menu, referenced by the button. */
  const menuId = useId();

  /** Registered base layers. */
  const baseLayers = layers.filter((l) => l.base);
  /** Registered overlays. */
  const overlays = layers.filter((l) => !l.base);

  return (
    <GeoMapControl position={position}>
      <GeoMapLayerControlRoot
        elevation={2}
        {...rootProps}
        className={[classes.root, className].filter(Boolean).join(" ")}
        sx={sx}
      >
        <IconButton
          aria-controls={anchor ? menuId : undefined}
          aria-expanded={Boolean(anchor)}
          aria-haspopup="menu"
          aria-label={ariaLabel}
          className={classes.button}
          onClick={(event) => setAnchor(event.currentTarget)}
        >
          {icon ?? <LayersIcon />}
        </IconButton>
      </GeoMapLayerControlRoot>
      <Menu
        anchorEl={anchor}
        className={classes.menu}
        onClose={() => setAnchor(null)}
        open={Boolean(anchor)}
        slotProps={{ list: { id: menuId } }}
      >
        {baseLayers.length > 0 && (
          <ListSubheader
            aria-labelledby={`${menuId}-base`}
            id={`${menuId}-base`}
            role="separator"
          >
            {baseLayersLabel}
          </ListSubheader>
        )}
        {baseLayers.map((entry) => (
          <MenuItem
            aria-checked={entry.name === baseLayer}
            dense
            key={entry.name}
            onClick={() => setBaseLayer(entry.name)}
            role="menuitemradio"
            selected={entry.name === baseLayer}
          >
            <ListItemIcon aria-hidden inert>
              <Radio
                checked={entry.name === baseLayer}
                disableRipple
                size="small"
              />
            </ListItemIcon>
            <ListItemText>{entry.title}</ListItemText>
          </MenuItem>
        ))}
        {overlays.length > 0 && (
          <ListSubheader
            aria-labelledby={`${menuId}-overlays`}
            id={`${menuId}-overlays`}
            role="separator"
          >
            {overlaysLabel}
          </ListSubheader>
        )}
        {overlays.map((entry) => (
          <MenuItem
            aria-checked={entry.visible}
            dense
            key={entry.name}
            onClick={() => entry.setVisible(!entry.visible)}
            role="menuitemcheckbox"
          >
            <ListItemIcon aria-hidden inert>
              <Checkbox checked={entry.visible} disableRipple size="small" />
            </ListItemIcon>
            <ListItemText>{entry.title}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </GeoMapControl>
  );
}
