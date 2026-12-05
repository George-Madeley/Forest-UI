"use client";

import LayersIcon from "@mui/icons-material/Layers";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import { styled, SxProps, Theme, useThemeProps } from "@mui/material/styles";
import { ReactNode, useId, useState } from "react";

import useGeoMap from "../../hooks/useGeoMap";
import GeoMapControl, { GeoMapControlPosition } from "../GeoMapControl";
import geoMapLayerControlClasses, {
  geoMapLayerControlName,
} from "./geoMapLayerControlClasses";

/**
 * GeoMap Layer Control Props
 */
export interface GeoMapLayerControlProps {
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
    <GeoMapControl position={themedProps.position}>
      <GeoMapLayerControlRoot
        className={[
          geoMapLayerControlClasses.root,
          themedProps.className ?? "",
        ].join(" ")}
        elevation={2}
        sx={themedProps.sx}
      >
        <IconButton
          aria-controls={anchor ? menuId : undefined}
          aria-expanded={Boolean(anchor)}
          aria-haspopup="menu"
          aria-label={themedProps["aria-label"] ?? "Layers"}
          className={geoMapLayerControlClasses.button}
          onClick={(event) => setAnchor(event.currentTarget)}
        >
          {themedProps.icon ?? <LayersIcon />}
        </IconButton>
      </GeoMapLayerControlRoot>
      <Menu
        anchorEl={anchor}
        className={geoMapLayerControlClasses.menu}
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
            {themedProps.baseLayersLabel ?? "Base layers"}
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
            {themedProps.overlaysLabel ?? "Overlays"}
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
