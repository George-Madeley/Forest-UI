import SyncIcon from "@mui/icons-material/Sync";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DataFetchingIllustration from "./illustration";

export const patternsDataFetchingNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/data-fetching",
  title: "Data fetching",
  description:
    "Call gRPC services with nice-grpc and keep their data fresh with TanStack Query.",
  icon: <SyncIcon />,
  illustration: DataFetchingIllustration,
};
