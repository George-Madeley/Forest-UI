import { NavigationItem } from "@forest/ui/types/navigation";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { Route } from "next";

import SectionHeading from "~/components/layout/SectionHeading";
import TileButton from "~/components/TileButton";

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
    <Stack spacing={4}>
      {librarySections
        .map((parent, parentIndex) => {
          if (parent.children?.length)
            return (
              <Stack key={parentIndex} spacing={2}>
                <SectionHeading id={parent.title ?? ""} level={1}>
                  {parent.title}
                </SectionHeading>
                <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={2}>
                  {parent.children
                    ?.map(
                      (child: NavigationItem<Route>, childIndex: number) => {
                        if (child.kind === "divider" || child.kind === "header")
                          return null;
                        return (
                          <Grid key={childIndex} size={4}>
                            <TileButton
                              href={child.href}
                              item={child}
                              sx={{
                                height: "100%",
                                aspectRatio: { xs: "unset", sm: 5 / 3 },
                                overflow: "hidden",
                              }}
                            />
                          </Grid>
                        );
                      }
                    )
                    .filter((child) => child !== null)}
                </Grid>
              </Stack>
            );
          else
            return (
              <Stack
                key={parentIndex}
                spacing={1}
                sx={{
                  alignItems: "center",
                  direction: "row",
                }}
              >
                {parent.icon}
                <Link
                  href={parent.href}
                  sx={{
                    textDecoration: "none",
                    color: "unset",
                  }}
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
