import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TileButton from "~/components/TileButton";
import { Fragment } from "react";
import Link from "@mui/material/Link";
import { componentsNavItem } from "./components/item";
import { hooksNavItem } from "./hooks/item";
import { modulesNavItem } from "./modules/item";
import { stylesNavItem } from "./styles/item";
import { utilsNavItem } from "./utils/item";

export default function Page() {
  const librarySections = [
    componentsNavItem,
    hooksNavItem,
    modulesNavItem,
    stylesNavItem,
    utilsNavItem,
  ];
  return (
    <Stack gap={4}>
      {librarySections
        .map((parent, parentIndex) => {
          if (parent.children?.length)
            return (
              <Fragment key={parentIndex}>
                <Typography variant="h6">{parent.title}</Typography>
                <Grid container columns={{ xs: 4, sm: 8, md: 12 }} spacing={2}>
                  {parent.children
                    ?.map((child, childIndex) => {
                      if (child.kind === "divider" || child.kind === "header")
                        return null;
                      return (
                        <Grid key={childIndex} size={4}>
                          <TileButton
                            item={child}
                            href={`/${parent.segment}/${child.segment}`}
                            sx={{
                              height: "100%",
                              aspectRatio: { xs: "unset", sm: 5 / 3 },
                              overflow: "hidden",
                            }}
                          />
                        </Grid>
                      );
                    })
                    .filter((child) => child !== null)}
                </Grid>
              </Fragment>
            );
          else
            return (
              <Stack
                key={parentIndex}
                direction="row"
                gap={1}
                alignItems="center"
              >
                {parent.icon}
                <Link
                  sx={{
                    textDecoration: "none",
                    color: "unset",
                  }}
                  href={`/${parent.segment}`}
                >
                  {parent.title}
                </Link>
              </Stack>
            );
        })
        .filter((parent) => parent !== null)}
    </Stack>
  );
}
