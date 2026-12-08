import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import GrpcErrorsIllustration from "./illustration";

export const grpcErrorsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/grpc/errors",
  title: "gRPC Errors",
  description:
    "Detect connection failures, show readable messages and redirect on auth errors.",
  icon: <ErrorOutlineIcon />,
  illustration: GrpcErrorsIllustration,
};
