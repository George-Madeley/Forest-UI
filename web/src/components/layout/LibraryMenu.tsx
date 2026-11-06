"use client";

import Box from "@mui/material/Box";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu, { MenuProps } from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

import NextLink from "~/components/NextLink";
import { docsLibraries, DocsLibraryId } from "~/constants/libraries";

interface LibraryMenuProps {
  /**
   * Element the menu opens from, or `null` when closed.
   */
  anchorEl: HTMLElement | null;
  /**
   * Called when the menu should close.
   */
  onClose: () => void;
  /**
   * The library whose docs are open, shown as selected.
   */
  current?: DocsLibraryId;
  /**
   * Id of the menu, referenced by the button's `aria-controls`.
   */
  id?: string;
  /**
   * Where the menu opens relative to its anchor.
   */
  anchorOrigin?: MenuProps["anchorOrigin"];
  /**
   * Which point of the menu is placed at `anchorOrigin`.
   */
  transformOrigin?: MenuProps["transformOrigin"];
}

/**
 * A menu linking to each library's docs, with its icon and a short
 * description.
 */
export default function LibraryMenu(props: LibraryMenuProps) {
  return (
    <Menu
      anchorEl={props.anchorEl}
      anchorOrigin={props.anchorOrigin}
      id={props.id}
      onClose={props.onClose}
      open={Boolean(props.anchorEl)}
      slotProps={{ list: { dense: true, sx: { minWidth: 280 } } }}
      transformOrigin={props.transformOrigin}
    >
      {docsLibraries.map((library) => (
        <MenuItem
          component={NextLink}
          href={library.href}
          key={library.id}
          onClick={props.onClose}
          selected={library.id === props.current}
          sx={{ gap: 1.5, py: 1 }}
        >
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
              {library.icon}
            </Box>
          </ListItemIcon>
          <ListItemText
            primary={library.title}
            secondary={library.description}
            slotProps={{ primary: { sx: { fontWeight: 600 } } }}
          />
        </MenuItem>
      ))}
    </Menu>
  );
}
