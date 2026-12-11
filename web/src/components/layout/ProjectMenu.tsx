"use client";

import Box from "@mui/material/Box";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu, { MenuProps } from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { usePathname } from "next/navigation";

import NextLink from "~/components/NextLink";
import { projectLinks } from "~/constants/links";

interface ProjectMenuProps {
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
}

/**
 * A menu of the project's links, such as the source code and the changelog,
 * with an icon and a short description each. External links open in a new
 * tab.
 */
export default function ProjectMenu(props: ProjectMenuProps) {
  const pathname = usePathname();

  return (
    <Menu
      anchorEl={props.anchorEl}
      anchorOrigin={props.anchorOrigin}
      id={props.id}
      onClose={props.onClose}
      open={Boolean(props.anchorEl)}
      slotProps={{ list: { dense: true, sx: { minWidth: 280 } } }}
    >
      {projectLinks.map((link) => (
        <MenuItem
          key={link.title}
          onClick={props.onClose}
          selected={link.href === pathname}
          sx={{ gap: 1.5, py: 1 }}
          {...(link.href.startsWith("https://")
            ? {
                component: "a",
                href: link.href,
                rel: "noopener noreferrer",
                target: "_blank",
              }
            : { component: NextLink, href: link.href })}
        >
          <ListItemIcon sx={{ minWidth: 0 }}>
            <Box
              sx={{
                display: "flex",
                p: 0.75,
                borderRadius: 1,
                border: 1,
                borderColor: "divider",
                color: "text.secondary",
              }}
            >
              {link.icon}
            </Box>
          </ListItemIcon>
          <ListItemText
            primary={link.title}
            secondary={link.description}
            slotProps={{ primary: { sx: { fontWeight: 600 } } }}
          />
        </MenuItem>
      ))}
    </Menu>
  );
}
