import StreamIcon from "@mui/icons-material/Stream";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import GrpcStreamsIllustration from "./illustration";

export const grpcStreamsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/grpc/streams",
  title: "gRPC Streams",
  description:
    "Keep a server stream open while a component is mounted, with retries.",
  icon: <StreamIcon />,
  illustration: GrpcStreamsIllustration,
};
