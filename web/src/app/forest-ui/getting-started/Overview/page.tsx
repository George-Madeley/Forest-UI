import BulletListItem from "~/components/BulletListItem";
import GitHubIcon from "@mui/icons-material/GitHub";

import DrawIcon from "@mui/icons-material/Draw";
import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TileButton from "~/components/TileButton";
import { NavigationItemExt } from "~/types/global";

export default function Page() {
  const linkTiles: NavigationItemExt[] = [
    {
      title: "Installation",
      description: "Add Forest-UI to your project with a few commands.",
      segment: "/forest-ui/getting-started/Installation",
      icon: <InstallDesktopIcon />,
    },
    {
      title: "Usage",
      description:
        "Learn how to import and use Forest-UI in a optimized manner.",
      segment: "/forest-ui/getting-started/Usage",
      icon: <DrawIcon />,
    },
    {
      title: "Source Code",
      description:
        "Investigate the source code and how the component are implemented.",
      segment: "https://github.com/George-Madeley/Forest-UI",
      icon: <GitHubIcon />,
    },
  ];

  return (
    <Stack gap={4}>
      <Typography variant="subtitle1">
        Forest-UI is a React component library that extends MUI. It&apos;s well
        documented, flexible, and can be easily integrated into pre-existing
        projects.
      </Typography>
      <Stack gap={2}>
        <Typography variant="h5">Introduction</Typography>
        <Typography>
          Forest UI is a React component library that extends{" "}
          <Link
            href="https://mui.com/"
            style={{
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            Material UI
          </Link>
          .
        </Typography>
        <Typography>
          It includes a comprehensive collection of prebuilt components that are
          ready for use in production right outside the box and extends MUIs
          suite of customization suite.
        </Typography>
      </Stack>
      <Stack gap={2}>
        <Typography variant="h5">Advantages of Forest-UI</Typography>
        <List dense sx={{ p: 0 }}>
          <BulletListItem>
            <Typography>
              <b>Designed for reuse:</b> Each component, hook, and system is
              designed to be shared across web apps, extracting common
              components into flexible, abstract components.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <b>Customizability:</b> each component is built using Material UIs
              pre-existing components whilst also extending the API to allow for
              each customization.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <b>Type-safe:</b> built in TypeScript using the latest type-safety
              standards ensuring as many runtime errors are caught at compile
              time whilst enhancing the intelligence of your IDEs intellisense.
            </Typography>
          </BulletListItem>
          <BulletListItem>
            <Typography>
              <b>In-house:</b> anything can be changed and modified by{" "}
              <i>YOU!</i> If you want a new feature or a fix to an outstanding
              issue, you can make the changes immediately without issue or
              exposing the code to the public.
            </Typography>
          </BulletListItem>
        </List>
      </Stack>
      <Stack gap={2}>
        <Typography variant="h5">Start now</Typography>
        <Typography>
          Get started with Forest-UI today through some of these useful
          resources:
        </Typography>
        <Grid container columns={{ xs: 6, sm: 8, md: 12 }} spacing={2}>
          {linkTiles.map((linkTile, index) => (
            <Grid key={index} size={4}>
              <TileButton
                item={linkTile}
                href={linkTile.segment ?? "/"}
                sx={{ height: "100%" }}
              />
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Stack>
  );
}
