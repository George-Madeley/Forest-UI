import { getItemTitle } from "@forest/ui/utils/navigation";
import Card, { CardProps } from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { svgIconClasses } from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";

import { NavigationItemExt } from "~/types/global";

interface TileButtonProps<TRoute extends string> extends CardProps {
  href: string;
  item: NavigationItemExt<TRoute>;
}

export default function TileButton<TRoute extends string>(
  props: TileButtonProps<TRoute>
) {
  const { item, href, ...cardProps } = props;
  return (
    <Card variant="outlined" {...cardProps}>
      <Link
        href={href}
        sx={{
          textDecoration: "none",
          color: "unset",
        }}
      >
        <CardActionArea sx={{ height: "100%" }}>
          <CardContent sx={{ height: "100%" }}>
            <Stack
              spacing={2}
              sx={{
                height: "100%",
                [`& .${svgIconClasses.root}, .svg-inline--fa`]: {
                  boxSizing: "content-box",
                  border: "1px solid var(--mui-palette-primary-main)",
                  color: "var(--mui-palette-primary-main)",
                  background:
                    "rgba(var(--mui-palette-primary-darkChannel) / 0.2)",
                  p: 1,
                  borderRadius: "15px",
                  boxShadow:
                    "50px 50px 150px 50px rgba(var(--mui-palette-primary-darkChannel) / 0.5)",
                },
              }}
            >
              {item.icon}
              <Stack sx={{ flex: 1, overflow: "hidden" }}>
                <Typography>
                  <b>{getItemTitle(item)}</b>
                </Typography>
                <Typography sx={{ textOverflow: "ellipsis" }} variant="body2">
                  {item.description}
                </Typography>
              </Stack>
            </Stack>
          </CardContent>
        </CardActionArea>
      </Link>
    </Card>
  );
}
