import DrawIcon from "@mui/icons-material/Draw";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import { Route } from "next";

import ContentsGrid from "~/components/contents/ContentsGrid";
import { GITHUB_LINK } from "~/constants/links";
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
  return <ContentsGrid items={linkTiles} />;
}
