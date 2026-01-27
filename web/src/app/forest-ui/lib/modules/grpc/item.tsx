import { NavigationItemExt } from "~/types/global";
import StorageIcon from "@mui/icons-material/Storage";

export const grpcNavItem: NavigationItemExt = {
  segment: "grpc",
  title: "gRPC",
  description: "A React wrapper around your gRPC service.",
  icon: <StorageIcon />,
};
