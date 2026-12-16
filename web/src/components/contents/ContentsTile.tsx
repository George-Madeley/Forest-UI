import { getItemTitle } from "@forest/ui/utils/navigation";
import Box from "@mui/material/Box";
import Card, { CardProps } from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { ComponentType } from "react";

import NextLink from "~/components/NextLink";
import { NavigationItemExt } from "~/types/global";

interface ContentsTileProps<TRoute extends string> extends CardProps {
  item: NavigationItemExt<TRoute>;
  /**
   * Shown when the item has no illustration of its own; otherwise its icon is.
   */
  fallbackIllustration?: ComponentType;
}

/**
 * A card linking to a docs page: an illustration of the page's subject, then
 * its title and a description of up to three lines.
 */
export default function ContentsTile<TRoute extends string>({
  item,
  fallbackIllustration,
  sx,
  ...cardProps
}: ContentsTileProps<TRoute>) {
  const Illustration = item.illustration ?? fallbackIllustration;
  const title = getItemTitle(item);
  const external = item.href.startsWith("http");

  return (
    <Card
      variant="outlined"
      {...cardProps}
      sx={[
        {
          height: "100%",
          borderRadius: 3,
          transition: "border-color 200ms, box-shadow 200ms",
          "&:hover, &:focus-within": {
            borderColor: "primary.main",
            boxShadow: 4,
          },
          "&:hover .ContentsTile-media > *": { transform: "scale(1.04)" },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <CardActionArea
        {...(external
          ? { href: item.href, rel: "noopener noreferrer", target: "_blank" }
          : { component: NextLink, href: item.href as Route })}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          height: "100%",
        }}
      >
        <Box
          className="ContentsTile-media"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            aspectRatio: "16 / 9",
            bgcolor: "action.hover",
            borderBottom: 1,
            borderColor: "divider",
            overflow: "hidden",
            color: "primary.main",
            "& > *": { transition: "transform 300ms" },
            "& > .MuiSvgIcon-root": { fontSize: 56 },
          }}
        >
          {Illustration ? <Illustration /> : item.icon}
        </Box>
        <Stack sx={{ flex: 1, gap: 0.5, p: 2 }}>
          <Typography component="span" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          {item.description && (
            <Typography
              color="text.secondary"
              sx={{
                // Clamped where cards sit side by side; in full on phones,
                // where there's no hover to reveal the rest.
                display: { xs: "block", sm: "-webkit-box" },
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 3,
                overflow: "hidden",
              }}
              title={
                typeof item.description === "string"
                  ? item.description
                  : undefined
              }
              variant="body2"
            >
              {item.description}
            </Typography>
          )}
        </Stack>
      </CardActionArea>
    </Card>
  );
}
