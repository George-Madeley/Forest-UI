import StorageIcon from "@mui/icons-material/Storage";

import { NavigationItemExt } from "~/types/global";

export const grpcNavItem: NavigationItemExt = {
  segment: "grpc",
  title: "gRPC",
  description: "A React wrapper around your gRPC service.",
  icon: <StorageIcon />,
};
