"use client";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LayersIcon from "@mui/icons-material/Layers";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import PentagonIcon from "@mui/icons-material/Pentagon";
import TouchAppIcon from "@mui/icons-material/TouchApp";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import dynamic from "next/dynamic";
import {
  ComponentType,
  KeyboardEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import NextLink from "~/components/NextLink";

// Leaflet reads `window` when imported, so the demos only render in the browser.
const LayersDemo = dynamic(
  () => import("./ShowcaseGeoMapDemos").then((demos) => demos.LayersDemo),
  {
    ssr: false,
    loading: () => (
      <Skeleton height="100%" variant="rectangular" width="100%" />
    ),
  }
);
const DevicesDemo = dynamic(
  () => import("./ShowcaseGeoMapDemos").then((demos) => demos.DevicesDemo),
  {
    ssr: false,
    loading: () => (
      <Skeleton height="100%" variant="rectangular" width="100%" />
    ),
  }
);
const DrawingDemo = dynamic(
  () => import("./ShowcaseGeoMapDemos").then((demos) => demos.DrawingDemo),
  {
    ssr: false,
    loading: () => (
      <Skeleton height="100%" variant="rectangular" width="100%" />
    ),
  }
);

/**
 * Whether an element has come near the viewport. Stays `true` once it has, so
 * content mounted on first sight isn't unmounted when scrolled away.
 *
 * @param rootMargin - How far outside the viewport counts as near.
 * @returns A ref for the element, and whether it has been near the viewport.
 */
function useSeen<T extends Element>(rootMargin: string) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (seen || !element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, seen]);

  return [ref, seen] as const;
}

interface ShowcaseFeature {
  id: string;
  icon: ReactNode;
  title: string;
  description: string;
  /**
   * What to try in the demo.
   */
  hint: string;
  href: Route;
  Demo: ComponentType;
}

const features: ShowcaseFeature[] = [
  {
    id: "layers",
    icon: <LayersIcon />,
    title: "Layers",
    description:
      "Switch between street, topographic, and vector maps, or bring your own WMS and WMTS services.",
    hint: "Open the layers menu in the top right to change the map.",
    href: "/docs/forest-geomap/layers",
    Demo: LayersDemo,
  },
  {
    id: "devices",
    icon: <MyLocationIcon />,
    title: "Devices",
    description:
      "Track live devices with custom markers, headings, accuracy circles, and trails, and let the map follow them.",
    hint: "Press the GPS button to follow the van; drag the map to stop.",
    href: "/docs/forest-geomap/devices",
    Demo: DevicesDemo,
  },
  {
    id: "drawing",
    icon: <PentagonIcon />,
    title: "Drawing",
    description:
      "Let users draw and edit circles, polygons, rectangles, and lines, such as geozones, with full-precision coordinates.",
    hint: "Drag the handles to edit a shape, or draw a new one from the toolbar.",
    href: "/docs/forest-geomap/shapes",
    Demo: DrawingDemo,
  },
];

/**
 * Home page section introducing Forest GeoMap: pick a feature down the side
 * to read about it and try it in a live map.
 */
export default function ShowcaseGeoMap() {
  const [selectedId, setSelectedId] = useState(features[0].id);
  const selected =
    features.find((feature) => feature.id === selectedId) ?? features[0];
  const { Demo } = selected;
  // The demos load Leaflet and public map tiles, so wait until the section is
  // about to scroll into view.
  const [mapRef, mapSeen] = useSeen<HTMLDivElement>("200px");

  /**
   * Moves between the tabs with the arrow, Home and End keys, as a tablist
   * should, focusing and selecting the new tab.
   *
   * @param event - The key press on the tablist.
   */
  const handleTabKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const index = features.findIndex((feature) => feature.id === selected.id);
    const next = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: features.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const feature = features[(next + features.length) % features.length];
    setSelectedId(feature.id);
    document.getElementById(`geomap-showcase-tab-${feature.id}`)?.focus();
  };

  return (
    <Stack component="section" sx={{ gap: { xs: 3, md: 5 } }}>
      <Stack sx={{ gap: 1.5, maxWidth: 640 }}>
        <Chip
          color="primary"
          label="Forest GeoMap"
          size="small"
          sx={{ alignSelf: "flex-start", fontWeight: 600 }}
          variant="outlined"
        />
        <Typography component="h2" sx={{ fontWeight: 700 }} variant="h4">
          Maps built from the parts you need
        </Typography>
        <Typography color="text.secondary">
          A Leaflet map library themed with MUI. Compose layers, devices,
          shapes, and controls, and save maps for use offline.
        </Typography>
      </Stack>
      <Grid container spacing={{ xs: 2, md: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack sx={{ gap: 1.5, height: "100%" }}>
            <Stack
              aria-label="Forest GeoMap features"
              aria-orientation="vertical"
              onKeyDown={handleTabKeyDown}
              role="tablist"
              sx={{ gap: 1.5, flex: 1 }}
            >
              {features.map((feature) => {
                const active = feature.id === selected.id;
                return (
                  <ButtonBase
                    aria-controls="geomap-showcase-panel"
                    aria-selected={active}
                    id={`geomap-showcase-tab-${feature.id}`}
                    key={feature.id}
                    onClick={() => setSelectedId(feature.id)}
                    role="tab"
                    sx={{
                      display: "block",
                      textAlign: "left",
                      borderRadius: 3,
                      p: 2,
                      border: 1,
                      borderColor: active ? "primary.main" : "divider",
                      bgcolor: "background.paper",
                      boxShadow: active ? 4 : 0,
                      transition: "all 200ms",
                      flex: 1,
                      "&:hover": { borderColor: "primary.main" },
                    }}
                    tabIndex={active ? 0 : -1}
                  >
                    <Stack
                      direction="row"
                      sx={{ gap: 1.5, alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          p: 1,
                          borderRadius: 2,
                          color: active
                            ? "primary.contrastText"
                            : "primary.main",
                          bgcolor: active ? "primary.main" : "action.hover",
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography sx={{ fontWeight: 600 }} variant="subtitle1">
                        {feature.title}
                      </Typography>
                    </Stack>
                    <Typography
                      color="text.secondary"
                      sx={{ mt: 1 }}
                      variant="body2"
                    >
                      {feature.description}
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Stack>
            <Button
              component={NextLink}
              endIcon={<ArrowForwardIcon />}
              fullWidth
              href={"/docs/forest-geomap" satisfies Route}
              sx={{ alignSelf: "flex-start", mt: 1 }}
              variant="contained"
            >
              Explore Forest GeoMap
            </Button>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            aria-labelledby={`geomap-showcase-tab-${selected.id}`}
            elevation={0}
            id="geomap-showcase-panel"
            role="tabpanel"
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              borderColor: "divider",
              borderWidth: "1px",
              borderStyle: "solid",
            }}
          >
            <Box ref={mapRef} sx={{ height: { xs: 360, sm: 480, md: 540 } }}>
              {mapSeen ? (
                <Demo key={selected.id} />
              ) : (
                <Skeleton height="100%" variant="rectangular" width="100%" />
              )}
            </Box>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{
                gap: 1,
                px: 2,
                py: 1.5,
                alignItems: { sm: "center" },
                justifyContent: "space-between",
                borderTop: 1,
                borderColor: "divider",
              }}
            >
              <Stack direction="row" sx={{ gap: 1, alignItems: "center" }}>
                <TouchAppIcon color="action" fontSize="small" />
                <Typography color="text.secondary" variant="body2">
                  {selected.hint}
                </Typography>
              </Stack>
              <Button
                component={NextLink}
                endIcon={<ArrowForwardIcon />}
                href={selected.href}
                size="small"
              >
                {selected.title} guide
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
