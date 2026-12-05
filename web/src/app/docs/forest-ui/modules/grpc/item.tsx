import StorageIcon from "@mui/icons-material/Storage";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import GrpcIllustration from "./illustration";

export const grpcNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/grpc",
  title: "gRPC",
  description: "A React wrapper around your gRPC service.",
  icon: <StorageIcon />,
  illustration: GrpcIllustration,
};
