import DrawIcon from "@mui/icons-material/Draw";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import Grid from "@mui/material/Grid";
import { Route } from "next";

import TileButton from "~/components/TileButton";
import { GITHUB_LINK } from "~/constants/link";
import { NavigationItemExt } from "~/types/global";

const linkTiles: NavigationItemExt<Route>[] = [
  {
    title: "Installation",
    description: "Add Forest-UI to your project with a few commands.",
    href: "/docs/forest-ui/getting-started/Installation",
    icon: <InstallDesktopIcon />,
  },
  {
    title: "Usage",
    description: "Learn how to import and use Forest-UI in a optimized manner.",
    href: "/docs/forest-ui/getting-started/Usage",
    icon: <DrawIcon />,
  },
  {
    title: "Source Code",
    description:
      "Investigate the source code and how the component are implemented.",
    href: GITHUB_LINK,
    icon: <GitHubIcon />,
  },
];

export default function LinkTiles() {
  return (
    <Grid columns={{ xs: 6, sm: 8, md: 12 }} container spacing={2}>
      {linkTiles.map((linkTile, index) => (
        <Grid key={index} size={4}>
          <TileButton
            href={linkTile.href}
            item={linkTile}
            sx={{ height: "100%" }}
          />
        </Grid>
      ))}
    </Grid>
  );
}
