import ReplayIcon from "@mui/icons-material/Replay";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import RetryAsyncIllustration from "./illustration";

export const retryAsyncNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/retryAsync",
  title: "Retry Async",
  description:
    "Retries the given asynchronous function multiple times until the promise is fulfilled or until the number of attempts reaches the number of retries.",
  icon: <ReplayIcon />,
  illustration: RetryAsyncIllustration,
};
