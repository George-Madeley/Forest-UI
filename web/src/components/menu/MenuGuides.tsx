"use client";

import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu, { MenuProps } from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import NextLink from "~/components/NextLink";
import { guideTracks } from "~/constants/links";

interface MenuGuidesProps {
  /**
   * Element the menu opens from, or `null` when closed.
   */
  anchorEl: HTMLElement | null;
  /**
   * Called when the menu should close.
   */
  onClose: () => void;
  /**
   * Id of the menu, referenced by the button's `aria-controls`.
   */
  id?: string;
  /**
   * Where the menu opens relative to its anchor.
   */
  anchorOrigin?: MenuProps["anchorOrigin"];
  /**
   * Which point of the menu sits at `anchorOrigin`.
   */
  transformOrigin?: MenuProps["transformOrigin"];
}

/**
 * The icon of a menu item, in a bordered box.
 */
function ItemIcon({ children }: { children: ReactNode }) {
  return (
    <ListItemIcon sx={{ minWidth: 0 }}>
      <Box
        sx={{
          display: "flex",
          p: 0.75,
          borderRadius: 1,
          border: 1,
          borderColor: "divider",
          color: "primary.main",
        }}
      >
        {children}
      </Box>
    </ListItemIcon>
  );
}

/**
 * A menu of the web development guides: the index, then each track.
 */
export default function MenuGuides(props: MenuGuidesProps) {
  const pathname = usePathname();

  return (
    <Menu
      anchorEl={props.anchorEl}
      anchorOrigin={props.anchorOrigin}
      id={props.id}
      onClose={props.onClose}
      open={Boolean(props.anchorEl)}
      slotProps={{ list: { dense: true, sx: { minWidth: 300 } } }}
      transformOrigin={props.transformOrigin}
    >
      <MenuItem
        component={NextLink}
        href="/guides"
        onClick={props.onClose}
        selected={pathname === "/guides"}
        sx={{ gap: 1.5, py: 1 }}
      >
        <ItemIcon>
          <AutoStoriesIcon />
        </ItemIcon>
        <ListItemText
          primary="All guides"
          secondary="Every track and article."
          slotProps={{ primary: { sx: { fontWeight: 600 } } }}
        />
      </MenuItem>
      <Divider />
      {guideTracks.map((track) => (
        <MenuItem
          component={NextLink}
          href={track.href}
          key={track.id}
          onClick={props.onClose}
          selected={pathname.startsWith(track.href)}
          sx={{ gap: 1.5, py: 1 }}
        >
          <ItemIcon>{track.icon}</ItemIcon>
          <ListItemText
            primary={track.title}
            secondary={track.description}
            slotProps={{ primary: { sx: { fontWeight: 600 } } }}
          />
        </MenuItem>
      ))}
    </Menu>
  );
}
