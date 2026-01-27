import { NavigationItemExt } from "~/types/global";
import ReplayIcon from "@mui/icons-material/Replay";

export const retryAsyncNavItem: NavigationItemExt = {
  segment: "retryAsync",
  title: "Retry Async",
  description:
    "Retries the given asynchronous function multiple times until the promise is fulfilled or until the number of attempts reaches the number of retries.",
  icon: <ReplayIcon />,
};
