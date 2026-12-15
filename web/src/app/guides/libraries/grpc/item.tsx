import CableIcon from "@mui/icons-material/Cable";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesGrpcIllustration from "./illustration";

export const librariesGrpcNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/grpc",
  title: "gRPC in the browser",
  description:
    "nice-grpc and ts-proto, and why they replaced improbable-eng's grpc-web.",
  icon: <CableIcon />,
  illustration: LibrariesGrpcIllustration,
};
